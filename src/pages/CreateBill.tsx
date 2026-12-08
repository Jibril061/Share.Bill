import { useState, useId, useEffect, useRef, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router'
import Button from '../components/Button'
import Card from '../components/Card'
import FormField from '../components/FormField'
import { getActiveVariant } from '../utils/variant'
import {
  type MenuItem,
  type DiscountType,
  type CalculationResult,
  formatRupiah,
  calculateBillBreakdown,
  formatShareableSummaryText,
  validateChargesInput,
} from '../utils/calculations'
import { AnimatedRupiah } from '../utils/motion'

export type { MenuItem, CalculationResult }

const DRAFT_STORAGE_KEY = 'sharebill_active_draft_v2'

const SESSION_NAME_SUGGESTIONS = [
  'Makan Malam Bersama',
  'Makan Siang Kantor',
  'Nongkrong & Kopi',
  'Patungan Kelompok',
]

interface DraftData {
  billName: string
  billDate: string
  billNote: string
  members: string[]
  menuItems: MenuItem[]
  taxPercent: string
  servicePercent: string
  discountType: DiscountType
  discountValue: string
}

interface LoadedDraftResult extends Partial<DraftData> {
  hasCorruptedCharges?: boolean
}

function sanitizeDraftCharge(raw: unknown): {
  value: string
  wasCorrupted: boolean
} {
  if (raw === undefined || raw === null) {
    return { value: '0', wasCorrupted: false }
  }
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) {
      return { value: '0', wasCorrupted: true }
    }
    return { value: String(raw), wasCorrupted: false }
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (trimmed === '') {
      return { value: '0', wasCorrupted: false }
    }
    const parsed = Number(trimmed)
    if (!Number.isFinite(parsed)) {
      return { value: '0', wasCorrupted: true }
    }
    return { value: trimmed, wasCorrupted: false }
  }
  return { value: '0', wasCorrupted: true }
}

function loadInitialDraft(): LoadedDraftResult {
  if (typeof window === 'undefined') return {}
  try {
    const savedRaw = sessionStorage.getItem(DRAFT_STORAGE_KEY)
    if (!savedRaw) return {}
    const parsed: unknown = JSON.parse(savedRaw)
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {}
    }

    const record = parsed as Record<string, unknown>

    // Validasi & deduplikasi daftar anggota (hanya string non-kosong)
    const cleanMembers: string[] = []
    if (Array.isArray(record.members)) {
      for (const m of record.members) {
        if (typeof m !== 'string') continue
        const trimmed = m.trim()
        if (!trimmed) continue
        const isDup = cleanMembers.some(
          (existing) => existing.toLowerCase() === trimmed.toLowerCase(),
        )
        if (!isDup) {
          cleanMembers.push(trimmed)
        }
      }
    }

    const memberSet = new Set(cleanMembers)

    // Validasi skema item menu; jangan mengalihkan pemesan diam-diam
    const cleanMenuItems: MenuItem[] = []
    if (Array.isArray(record.menuItems)) {
      record.menuItems.forEach((rawItem, idx) => {
        if (
          typeof rawItem !== 'object' ||
          rawItem === null ||
          Array.isArray(rawItem)
        ) {
          return
        }
        const item = rawItem as Record<string, unknown>
        const name = typeof item.name === 'string' ? item.name.trim() : ''
        const price =
          typeof item.price === 'number' &&
          Number.isFinite(item.price) &&
          item.price > 0
            ? Math.round(item.price)
            : 0
        if (!name || price <= 0) return

        const id =
          typeof item.id === 'string' && item.id.trim()
            ? item.id.trim()
            : `restored-${idx}-${Date.now()}`

        const assignedMembers = Array.isArray(item.assignedMembers)
          ? Array.from(
              new Set(
                item.assignedMembers
                  .filter((m): m is string => typeof m === 'string')
                  .map((m) => m.trim())
                  .filter((m) => memberSet.has(m)),
              ),
            )
          : []

        cleanMenuItems.push({ id, name, price, assignedMembers })
      })
    }

    const parsedTax = sanitizeDraftCharge(record.taxPercent)
    const parsedService = sanitizeDraftCharge(record.servicePercent)
    const parsedDiscount = sanitizeDraftCharge(record.discountValue)
    const hasCorruptedCharges =
      parsedTax.wasCorrupted ||
      parsedService.wasCorrupted ||
      parsedDiscount.wasCorrupted

    return {
      billName: typeof record.billName === 'string' ? record.billName : '',
      billDate: typeof record.billDate === 'string' ? record.billDate : '',
      billNote: typeof record.billNote === 'string' ? record.billNote : '',
      members: cleanMembers,
      menuItems: cleanMenuItems,
      taxPercent: parsedTax.value,
      servicePercent: parsedService.value,
      discountType: record.discountType === 'percent' ? 'percent' : 'nominal',
      discountValue: parsedDiscount.value,
      hasCorruptedCharges,
    }
  } catch {
    // Abaikan jika sessionStorage tidak tersedia atau JSON rusak
  }
  return {}
}

function CreateBill() {
  const [searchParams] = useSearchParams()
  const activeVariant = getActiveVariant(searchParams)
  const isVariantB = activeVariant === 'B'

  const memberInputId = useId()
  const itemNameInputId = useId()
  const itemPriceInputId = useId()

  const memberInputRef = useRef<HTMLInputElement | null>(null)
  const itemNameInputRef = useRef<HTMLInputElement | null>(null)
  const itemPriceInputRef = useRef<HTMLInputElement | null>(null)
  const taxInputRef = useRef<HTMLInputElement | null>(null)
  const serviceInputRef = useRef<HTMLInputElement | null>(null)
  const discountInputRef = useRef<HTMLInputElement | null>(null)
  const resultSectionRef = useRef<HTMLDivElement | null>(null)
  const formTopRef = useRef<HTMLDivElement | null>(null)
  const resetModalRef = useRef<HTMLDivElement | null>(null)
  const lastResetTriggerRef = useRef<HTMLElement | null>(null)

  const [initialDraft] = useState<LoadedDraftResult>(() => loadInitialDraft())

  // 1. Informasi Sesi Tagihan
  const [billName, setBillName] = useState(
    () => initialDraft.billName ?? '',
  )
  const [billDate, setBillDate] = useState(
    () => initialDraft.billDate ?? '',
  )
  const [billNote, setBillNote] = useState(
    () => initialDraft.billNote ?? '',
  )
  const [showOptionalSessionDetails, setShowOptionalSessionDetails] = useState(
    () => Boolean(initialDraft.billDate || initialDraft.billNote),
  )
  const [billNameTouched, setBillNameTouched] = useState(false)

  // 2. Anggota Tagihan
  const [members, setMembers] = useState<string[]>(() =>
    Array.isArray(initialDraft.members) ? initialDraft.members : [],
  )
  const [newMemberName, setNewMemberName] = useState('')
  const [memberError, setMemberError] = useState<string | null>(null)
  const [memberSuccessHint, setMemberSuccessHint] = useState<string | null>(
    null,
  )
  const [editingMemberOldName, setEditingMemberOldName] = useState<
    string | null
  >(null)
  const [editingMemberNewName, setEditingMemberNewName] = useState('')

  // 3. Menu Pesanan & Alokasi Pemesan
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() =>
    Array.isArray(initialDraft.menuItems) ? initialDraft.menuItems : [],
  )
  const [newItemName, setNewItemName] = useState('')
  const [newItemPrice, setNewItemPrice] = useState('')
  const [selectedNewAssignees, setSelectedNewAssignees] = useState<string[]>(
    () => (Array.isArray(initialDraft.members) ? initialDraft.members : []),
  )
  const [itemError, setItemError] = useState<string | null>(null)
  const [itemSuccessHint, setItemSuccessHint] = useState<string | null>(null)
  const [rowAssigneeHint, setRowAssigneeHint] = useState<{
    itemId: string
    message: string
  } | null>(null)
  const [editingItemId, setEditingItemId] = useState<string | null>(null)

  // 4. Biaya Tambahan (Pajak, Layanan, Diskon)
  const [taxPercent, setTaxPercent] = useState(
    () => initialDraft.taxPercent ?? '0',
  )
  const [servicePercent, setServicePercent] = useState(
    () => initialDraft.servicePercent ?? '0',
  )
  const [discountType, setDiscountType] = useState<DiscountType>(() =>
    initialDraft.discountType === 'percent' ? 'percent' : 'nominal',
  )
  const [discountValue, setDiscountValue] = useState(
    () => initialDraft.discountValue ?? '0',
  )
  const [showCustomCharges, setShowCustomCharges] = useState(() =>
    Boolean(
      (initialDraft.taxPercent && initialDraft.taxPercent !== '0') ||
        (initialDraft.servicePercent && initialDraft.servicePercent !== '0') ||
        (initialDraft.discountValue && initialDraft.discountValue !== '0'),
    ),
  )

  // 5. Hasil Perhitungan & Feedback Interaksi
  const [calcNotice, setCalcNotice] = useState<string | null>(null)
  const [draftChargeWarning, setDraftChargeWarning] = useState<string | null>(
    () =>
      initialDraft.hasCorruptedCharges
        ? 'Sebagian nilai pajak/layanan/diskon pada draft tidak valid dan telah direset aman ke 0.'
        : null,
  )
  const [showResetFeedback, setShowResetFeedback] = useState(false)
  const [copySuccess, setCopySuccess] = useState(false)

  // H1: State Modal Konfirmasi Reset untuk Varian B
  const [showResetModal, setShowResetModal] = useState(false)

  // Simpan otomatis draft ke sessionStorage setiap ada perubahan
  useEffect(() => {
    try {
      const draft: DraftData = {
        billName,
        billDate,
        billNote,
        members,
        menuItems,
        taxPercent,
        servicePercent,
        discountType,
        discountValue,
      }
      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft))
    } catch {
      // Abaikan error penyimpanan
    }
  }, [
    billName,
    billDate,
    billNote,
    members,
    menuItems,
    taxPercent,
    servicePercent,
    discountType,
    discountValue,
  ])

  // Daftar menu yang belum memiliki pemesan valid (kasus hapus anggota tunggal)
  const unassignedMenus = useMemo(
    () =>
      menuItems.filter(
        (item) =>
          item.assignedMembers.filter((m) => members.includes(m)).length === 0,
      ),
    [menuItems, members],
  )

  // Validasi Input Biaya Tambahan (Pajak, Layanan, Diskon) — satu sumber aturan
  const {
    taxError,
    serviceError,
    discountError,
    hasError: hasChargeErrors,
  } = useMemo(
    () =>
      validateChargesInput({
        taxPercent,
        servicePercent,
        discountType,
        discountValue,
      }),
    [taxPercent, servicePercent, discountType, discountValue],
  )
  const firstChargeError = taxError || serviceError || discountError

  // H2: Status Kesiapan Hitung Tagihan
  const isBillNameValid = billName.trim().length > 0
  const isMembersValid = members.length >= 1
  const isMenuItemsValid =
    menuItems.length >= 1 && unassignedMenus.length === 0
  const isReadyToCalculate =
    isBillNameValid && isMembersValid && isMenuItemsValid && !hasChargeErrors
  const metCount =
    (isBillNameValid ? 1 : 0) +
    (isMembersValid ? 1 : 0) +
    (isMenuItemsValid ? 1 : 0)

  // H3: Live Preview Nominal Rupiah (Inline via labelSuffix tanpa layout shift)
  const cleanPriceString = newItemPrice.replace(/\./g, '').replace(/,/g, '')
  const parsedPricePreview = parseFloat(cleanPriceString)
  const showPricePreview =
    isVariantB && !isNaN(parsedPricePreview) && parsedPricePreview > 0

  // Validasi Nama Tagihan
  const billNameHasError = billNameTouched && billName.trim() === ''

  // Pemesan aktif yang valid pada form tambah menu
  const activeNewAssignees = useMemo(
    () => selectedNewAssignees.filter((m) => members.includes(m)),
    [selectedNewAssignees, members],
  )
  const isAllSelectedForNew =
    members.length > 0 && activeNewAssignees.length === members.length

  // Perhitungan Otomatis & Real-Time ditahan bila ada menu tanpa pemesan atau input biaya invalid
  const liveCalculationResult = useMemo<CalculationResult | null>(() => {
    if (
      members.length === 0 ||
      menuItems.length === 0 ||
      unassignedMenus.length > 0 ||
      hasChargeErrors
    ) {
      return null
    }

    return calculateBillBreakdown({
      billName: billName.trim() || 'Tagihan Makan Bersama',
      billDate,
      billNote,
      members,
      menuItems,
      charges: {
        taxPercent: parseFloat(taxPercent) || 0,
        servicePercent: parseFloat(servicePercent) || 0,
        discountType,
        discountValue: parseFloat(discountValue) || 0,
      },
    })
  }, [
    billName,
    billDate,
    billNote,
    members,
    menuItems,
    unassignedMenus.length,
    hasChargeErrors,
    taxPercent,
    servicePercent,
    discountType,
    discountValue,
  ])

  // --------------------------------------------------------------------------
  // 1. Pengelolaan Anggota (Mendukung Input Tunggal & Koma Sekaligus)
  // --------------------------------------------------------------------------
  const handleAddMember = () => {
    const rawInput = newMemberName.trim()
    if (!rawInput) {
      setMemberError(
        'Ketik nama anggota terlebih dahulu (contoh: Andi), lalu tekan Enter.',
      )
      memberInputRef.current?.focus()
      return
    }

    // Dukung input cepat beberapa nama sekaligus dipisahkan koma (misal: "Andi, Budi, Citra")
    const candidateNames = rawInput
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)

    if (candidateNames.length === 0) {
      setMemberError('Nama anggota tidak boleh kosong.')
      return
    }

    const updatedMembers = [...members]
    const addedNow: string[] = []
    const duplicates: string[] = []

    for (const candidate of candidateNames) {
      const isDuplicate = updatedMembers.some(
        (m) => m.toLowerCase() === candidate.toLowerCase(),
      )
      if (isDuplicate) {
        duplicates.push(candidate)
      } else {
        updatedMembers.push(candidate)
        addedNow.push(candidate)
      }
    }

    if (addedNow.length === 0 && duplicates.length > 0) {
      setMemberError(
        `Nama "${duplicates[0]}" sudah ada di daftar anggota. Gunakan nama panggilan atau inisial pembeda (misal: ${duplicates[0]} B).`,
      )
      memberInputRef.current?.focus()
      return
    }

    // Jika sebelumnya semua anggota terpilih pada form menu baru (atau belum ada anggota), sertakan anggota baru
    const wasAllSelected =
      members.length === 0 || activeNewAssignees.length === members.length

    setMembers(updatedMembers)
    setNewMemberName('')
    setCalcNotice(null)

    if (duplicates.length > 0) {
      setMemberSuccessHint(
        addedNow.length === 1
          ? `✓ ${addedNow[0]} berhasil ditambahkan.`
          : `✓ ${addedNow.length} anggota (${addedNow.join(', ')}) berhasil ditambahkan.`,
      )
      setMemberError(
        `Nama duplikat dilewati karena sudah terdaftar: "${duplicates.join(', ')}".`,
      )
    } else {
      setMemberError(null)
      setMemberSuccessHint(
        addedNow.length === 1
          ? `${addedNow[0]} ditambahkan. Ketik nama lain lalu tekan Enter, atau lanjut ke Langkah 3.`
          : `${addedNow.length} anggota (${addedNow.join(', ')}) berhasil ditambahkan.`,
      )
    }

    if (wasAllSelected) {
      setSelectedNewAssignees(updatedMembers)
    }

    // Kembalikan fokus ke input anggota agar pengguna bisa langsung mengetik nama berikutnya
    setTimeout(() => {
      memberInputRef.current?.focus()
    }, 10)
  }

  const handleRemoveMember = (nameToRemove: string) => {
    const updatedMembers = members.filter((m) => m !== nameToRemove)
    const orphanedMenuNames: string[] = []

    const nextMenuItems = menuItems.map((item) => {
      const hadMember = item.assignedMembers.includes(nameToRemove)
      const filtered = item.assignedMembers.filter((m) => m !== nameToRemove)
      if (hadMember && filtered.length === 0) {
        orphanedMenuNames.push(item.name)
      }
      return {
        ...item,
        assignedMembers: filtered,
      }
    })

    setMembers(updatedMembers)
    setSelectedNewAssignees((prev) => prev.filter((m) => m !== nameToRemove))
    setMenuItems(nextMenuItems)

    if (editingMemberOldName === nameToRemove) {
      setEditingMemberOldName(null)
      setEditingMemberNewName('')
    }

    setMemberError(null)
    setCalcNotice(null)

    if (orphanedMenuNames.length > 0) {
      setMemberSuccessHint(
        `Anggota "${nameToRemove}" dihapus. Perhatian: ${orphanedMenuNames.length} menu (${orphanedMenuNames.join(', ')}) kini belum memiliki pemesan.`,
      )
      setItemError(
        `Menu "${orphanedMenuNames.join('", "')}" kehilangan seluruh pemesan karena "${nameToRemove}" dihapus. Pilih pemesan baru atau hapus menu tersebut agar tagihan dapat dihitung.`,
      )
    } else {
      setMemberSuccessHint(
        `✓ Anggota "${nameToRemove}" berhasil dihapus dari daftar.`,
      )
    }
  }

  const startEditMember = (memberName: string) => {
    setEditingMemberOldName(memberName)
    setEditingMemberNewName(memberName)
    setMemberError(null)
  }

  const saveEditMember = () => {
    if (!editingMemberOldName) return
    const trimmed = editingMemberNewName.trim()
    if (!trimmed) {
      setMemberError('Nama anggota tidak boleh kosong.')
      return
    }

    const isDuplicate = members.some(
      (m) =>
        m.toLowerCase() === trimmed.toLowerCase() &&
        m !== editingMemberOldName,
    )
    if (isDuplicate) {
      setMemberError(`Anggota dengan nama "${trimmed}" sudah ada.`)
      return
    }

    setMembers((prev) =>
      prev.map((m) => (m === editingMemberOldName ? trimmed : m)),
    )
    setMenuItems((prev) =>
      prev.map((item) => ({
        ...item,
        assignedMembers: item.assignedMembers.map((m) =>
          m === editingMemberOldName ? trimmed : m,
        ),
      })),
    )
    setSelectedNewAssignees((prev) =>
      prev.map((m) => (m === editingMemberOldName ? trimmed : m)),
    )

    setMemberSuccessHint(
      `✓ Nama anggota "${editingMemberOldName}" berhasil diubah menjadi "${trimmed}".`,
    )
    setEditingMemberOldName(null)
    setEditingMemberNewName('')
    setMemberError(null)
  }

  // --------------------------------------------------------------------------
  // 2. Pengelolaan Menu & Interaksi Checkbox Pemesan
  // --------------------------------------------------------------------------
  const toggleNewItemAssignee = (memberName: string) => {
    setSelectedNewAssignees((prev) => {
      const currentValid = prev.filter((m) => members.includes(m))
      const exists = currentValid.includes(memberName)
      return exists
        ? currentValid.filter((m) => m !== memberName)
        : [...currentValid, memberName]
    })
    if (itemError) setItemError(null)
  }

  const handleSelectAllForNew = () => {
    setSelectedNewAssignees([...members])
    if (itemError) setItemError(null)
  }

  const handleClearAllForNew = () => {
    setSelectedNewAssignees([])
    if (itemError) setItemError(null)
  }

  const handleAddOrSaveMenuItem = () => {
    const trimmedName = newItemName.trim()
    const parsedPrice = parseFloat(cleanPriceString)

    if (!trimmedName) {
      setItemError(
        'Ketik nama menu terlebih dahulu (contoh: Nasi Goreng Spesial).',
      )
      itemNameInputRef.current?.focus()
      return
    }

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setItemError(
        'Masukkan harga menu berupa angka lebih dari 0 (contoh: 25000).',
      )
      itemPriceInputRef.current?.focus()
      return
    }

    // Pastikan pemesan menu valid
    let finalAssignees: string[] = []
    if (members.length > 0) {
      finalAssignees = activeNewAssignees
      if (finalAssignees.length === 0) {
        setItemError(
          'Centang minimal 1 anggota yang memesan menu ini (atau klik "Pilih Semua").',
        )
        return
      }
    }

    const roundedPrice = Math.round(parsedPrice)

    if (editingItemId) {
      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === editingItemId
            ? {
                ...item,
                name: trimmedName,
                price: roundedPrice,
                assignedMembers: finalAssignees,
              }
            : item,
        ),
      )
      setEditingItemId(null)
      setItemSuccessHint(
        `Perubahan pada menu "${trimmedName}" (${formatRupiah(roundedPrice)}) berhasil disimpan.`,
      )
    } else {
      const newItem: MenuItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: trimmedName,
        price: roundedPrice,
        assignedMembers: finalAssignees,
      }
      setMenuItems((prev) => [...prev, newItem])
      setItemSuccessHint(
        `"${trimmedName}" (${formatRupiah(roundedPrice)}) ditambahkan. Silakan ketik menu berikutnya.`,
      )
    }

    setNewItemName('')
    setNewItemPrice('')
    setSelectedNewAssignees([...members])
    setItemError(null)
    setCalcNotice(null)

    // Kembalikan fokus ke input Nama Menu agar pengguna bisa langsung mengetik item berikutnya
    setTimeout(() => {
      itemNameInputRef.current?.focus()
    }, 10)
  }

  const handleStartEditMenuItem = (item: MenuItem) => {
    setEditingItemId(item.id)
    setNewItemName(item.name)
    setNewItemPrice(String(item.price))
    const validAssigned = item.assignedMembers.filter((m) =>
      members.includes(m),
    )
    setSelectedNewAssignees(
      validAssigned.length > 0 ? validAssigned : [...members],
    )
    setItemError(null)
    setItemSuccessHint(null)
    itemNameInputRef.current?.focus()
  }

  const handleCancelEditMenuItem = () => {
    setEditingItemId(null)
    setNewItemName('')
    setNewItemPrice('')
    setSelectedNewAssignees([...members])
    setItemError(null)
  }

  const handleRemoveMenuItem = (idToRemove: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== idToRemove))
    if (editingItemId === idToRemove) {
      handleCancelEditMenuItem()
    }
    setItemSuccessHint(null)
  }

  const handleToggleRowAssignee = (itemId: string, memberName: string) => {
    setMenuItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item
        const current = item.assignedMembers.filter((m) =>
          members.includes(m),
        )
        const exists = current.includes(memberName)
        // Cegah 0 pemesan; minimal 1 pemesan harus tetap terpilih
        if (exists && current.length <= 1) {
          setRowAssigneeHint({
            itemId,
            message: `Minimal 1 pemesan wajib dipilih. Centang nama anggota lain terlebih dahulu sebelum menghapus centang ${memberName}.`,
          })
          return item
        }
        setRowAssigneeHint(null)
        const next = exists
          ? current.filter((m) => m !== memberName)
          : [...current, memberName]
        if (next.length > 0 && itemError) {
          setItemError(null)
        }
        return { ...item, assignedMembers: next }
      }),
    )
  }

  const handleAssignAllRow = (itemId: string) => {
    if (members.length === 0) return
    setRowAssigneeHint(null)
    if (itemError) setItemError(null)
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, assignedMembers: [...members] } : item,
      ),
    )
  }

  // Navigasi ke Ringkasan Pembayaran & Contoh Skenario
  const handleCalculate = () => {
    setBillNameTouched(true)
    setCalcNotice(null)

    if (!billName.trim()) {
      setCalcNotice(
        'Mohon isi Nama Sesi Tagihan pada Langkah 1 (atau klik salah satu saran nama sesi).',
      )
      return
    }

    if (members.length === 0) {
      setCalcNotice(
        'Tambahkan minimal 1 anggota pada Langkah 2 untuk melihat pembagian tagihan.',
      )
      memberInputRef.current?.focus()
      return
    }

    if (menuItems.length === 0) {
      setCalcNotice(
        'Tambahkan minimal 1 menu pesanan pada Langkah 3 untuk menghitung total tagihan.',
      )
      itemNameInputRef.current?.focus()
      return
    }

    if (unassignedMenus.length > 0) {
      const names = unassignedMenus.map((m) => m.name).join(', ')
      setCalcNotice(
        `Perhitungan ditahan karena ${unassignedMenus.length} menu belum memiliki pemesan (${names}). Pilih pemesan baru pada Langkah 3 atau hapus menu tersebut.`,
      )
      return
    }

    if (hasChargeErrors) {
      setShowCustomCharges(true)
      setCalcNotice(
        firstChargeError ||
          'Perbaiki input pajak, biaya layanan, atau diskon yang tidak valid pada Langkah 4.',
      )
      if (taxError) taxInputRef.current?.focus()
      else if (serviceError) serviceInputRef.current?.focus()
      else if (discountError) discountInputRef.current?.focus()
      return
    }

    setCopySuccess(false)

    setTimeout(() => {
      resultSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 60)
  }

  const handleLoadSampleScenario = () => {
    const sampleMembers = ['Andi', 'Budi', 'Citra']
    const sampleItems: MenuItem[] = [
      {
        id: 'sample-1',
        name: 'Ayam Bakar Madu',
        price: 28000,
        assignedMembers: ['Andi'],
      },
      {
        id: 'sample-2',
        name: 'Nasi Goreng Spesial',
        price: 23000,
        assignedMembers: ['Budi'],
      },
      {
        id: 'sample-3',
        name: 'Mie Goreng Seafood',
        price: 20000,
        assignedMembers: ['Citra'],
      },
      {
        id: 'sample-4',
        name: 'Kentang Goreng (Sharing)',
        price: 15000,
        assignedMembers: ['Andi', 'Budi', 'Citra'],
      },
      {
        id: 'sample-5',
        name: 'Es Teh Manis Pitcher (Bersama)',
        price: 18000,
        assignedMembers: ['Andi', 'Budi', 'Citra'],
      },
    ]

    setBillName('Makan Malam Kelompok QWERTY')
    setBillDate(new Date().toISOString().slice(0, 10))
    setBillNote('Resto Nusantara, transfer ke Andi (BCA 123456xxxx)')
    setShowOptionalSessionDetails(true)
    setBillNameTouched(false)
    setMembers(sampleMembers)
    setMenuItems(sampleItems)
    setSelectedNewAssignees(sampleMembers)
    setTaxPercent('10')
    setServicePercent('0')
    setDiscountType('nominal')
    setDiscountValue('0')
    setShowCustomCharges(true)
    setMemberError(null)
    setMemberSuccessHint(null)
    setItemError(null)
    setItemSuccessHint(null)
    setRowAssigneeHint(null)
    setCalcNotice(null)
  }

  // --------------------------------------------------------------------------
  // 4. Reset Form & Salin Rincian
  // --------------------------------------------------------------------------
  const executeReset = () => {
    setBillName('')
    setBillDate('')
    setBillNote('')
    setShowOptionalSessionDetails(false)
    setBillNameTouched(false)
    setMembers([])
    setNewMemberName('')
    setMemberError(null)
    setMemberSuccessHint(null)
    setEditingMemberOldName(null)
    setEditingMemberNewName('')
    setMenuItems([])
    setNewItemName('')
    setNewItemPrice('')
    setSelectedNewAssignees([])
    setEditingItemId(null)
    setItemError(null)
    setItemSuccessHint(null)
    setRowAssigneeHint(null)
    setTaxPercent('0')
    setServicePercent('0')
    setDiscountType('nominal')
    setDiscountValue('0')
    setShowCustomCharges(false)
    setCalcNotice(null)
    setDraftChargeWarning(null)
    setShowResetModal(false)
    setShowResetFeedback(true)
    setCopySuccess(false)

    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY)
    } catch {
      // ignore
    }

    setTimeout(() => {
      setShowResetFeedback(false)
    }, 3500)
  }

  const handleResetClick = () => {
    if (isVariantB) {
      const hasData = Boolean(
        billName.trim() ||
          billNote.trim() ||
          members.length > 0 ||
          menuItems.length > 0,
      )
      if (hasData) {
        lastResetTriggerRef.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null
        setShowResetModal(true)
        return
      }
      executeReset()
    } else {
      executeReset()
    }
  }

  const handleCancelReset = () => {
    setShowResetModal(false)
    requestAnimationFrame(() => {
      lastResetTriggerRef.current?.focus()
    })
  }

  const handleCopySummary = async () => {
    if (!liveCalculationResult) return
    const text = formatShareableSummaryText(liveCalculationResult)
    try {
      await navigator.clipboard.writeText(text)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 4000)
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = text
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 4000)
    }
  }

  // Trap keyboard focus inside reset dialog and close on Escape
  useEffect(() => {
    if (!showResetModal) return
    const dialog = resetModalRef.current
    const focusables = dialog
      ? Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
      : []

    focusables[0]?.focus()

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setShowResetModal(false)
        requestAnimationFrame(() => {
          lastResetTriggerRef.current?.focus()
        })
        return
      }
      if (e.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [showResetModal])

  // Cegah perubahan nilai <input type="number"> akibat scroll roda mouse tanpa memindahkan fokus
  useEffect(() => {
    const handleWheelOnNumberInput = (e: WheelEvent) => {
      const active = document.activeElement
      if (
        active instanceof HTMLInputElement &&
        active.type === 'number' &&
        e.target instanceof Node &&
        (e.target === active || active.contains(e.target))
      ) {
        e.preventDefault()
        const scale =
          e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1
        window.scrollBy({
          left: e.deltaX * scale,
          top: e.deltaY * scale,
          behavior: 'auto',
        })
      }
    }
    document.addEventListener('wheel', handleWheelOnNumberInput, {
      passive: false,
    })
    return () => {
      document.removeEventListener('wheel', handleWheelOnNumberInput)
    }
  }, [])

  // Subtotal khusus Langkah 3 (independen dari validasi pajak/layanan/diskon)
  const menuSubtotal = useMemo(
    () =>
      menuItems.reduce((acc, item) => {
        const hasValidAssignee = item.assignedMembers.some((m) =>
          members.includes(m),
        )
        return hasValidAssignee ? acc + Math.max(0, Math.round(item.price)) : acc
      }, 0),
    [menuItems, members],
  )

  // Live preview perhitungan biaya tambahan di bagian 4 (null jika input biaya invalid)
  const livePreviewCalc = useMemo<CalculationResult | null>(() => {
    if (hasChargeErrors) return null
    return calculateBillBreakdown({
      billName: billName || 'Pratinjau',
      members,
      menuItems,
      charges: {
        taxPercent: parseFloat(taxPercent) || 0,
        servicePercent: parseFloat(servicePercent) || 0,
        discountType,
        discountValue: parseFloat(discountValue) || 0,
      },
    })
  }, [
    billName,
    members,
    menuItems,
    hasChargeErrors,
    taxPercent,
    servicePercent,
    discountType,
    discountValue,
  ])

  const hasActiveCharges =
    !hasChargeErrors &&
    ((parseFloat(taxPercent) || 0) > 0 ||
      (parseFloat(servicePercent) || 0) > 0 ||
      (parseFloat(discountValue) || 0) > 0)
  const chargesPanelVisible =
    showCustomCharges || hasActiveCharges || hasChargeErrors

  const vParam = searchParams.get('v')?.toLowerCase()
  const backHref =
    vParam === 'a' ? '/?v=a' : vParam === 'b' ? '/?v=b' : '/'

  return (
    <main id="main-content" className="create-bill-page" ref={formTopRef}>
      <div className="page-top-bar">
        <Link to={backHref} className="back-link">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Kembali ke Beranda</span>
        </Link>

        <button
          type="button"
          className="btn-sample-loader"
          onClick={handleLoadSampleScenario}
          title="Isi formulir dengan contoh skenario makan bersama 3 orang untuk mencoba fitur"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <span>Isi Contoh Skenario</span>
        </button>
      </div>

      <div className="page-header-block">
        <div className="page-header-top-row">
          <div>
            <h1 className="page-main-title">Buat Tagihan</h1>
            <p className="page-main-subtitle">
              Isi nama sesi, tambahkan teman, lalu masukkan menu beserta
              pemesannya. Pembagian per orang dihitung otomatis hingga selisih
              Rp0.
            </p>
          </div>
        </div>

        <nav
          className="workflow-progress-strip"
          aria-label="Tahapan pengisian tagihan"
        >
          <a
            href="#step-1"
            className={`workflow-step-pill ${isBillNameValid ? 'is-done' : 'is-active'}`}
          >
            <span className="workflow-step-num" aria-hidden="true">
              {isBillNameValid ? '✓' : '1'}
            </span>
            <span>Nama Sesi</span>
          </a>
          <a
            href="#step-2"
            className={`workflow-step-pill ${isMembersValid ? 'is-done' : isBillNameValid ? 'is-active' : ''}`}
          >
            <span className="workflow-step-num" aria-hidden="true">
              {isMembersValid ? '✓' : '2'}
            </span>
            <span>Anggota ({members.length})</span>
          </a>
          <a
            href="#step-3"
            className={`workflow-step-pill ${isMenuItemsValid ? 'is-done' : isMembersValid ? 'is-active' : ''}`}
          >
            <span className="workflow-step-num" aria-hidden="true">
              {isMenuItemsValid ? '✓' : '3'}
            </span>
            <span>Menu ({menuItems.length})</span>
          </a>
          <a
            href="#step-4"
            className={`workflow-step-pill ${liveCalculationResult ? 'is-done' : ''}`}
          >
            <span className="workflow-step-num" aria-hidden="true">
              {liveCalculationResult ? '✓' : '4'}
            </span>
            <span>Pajak &amp; Hasil</span>
          </a>
        </nav>
      </div>

      <Card
        id="step-1"
        stepBadge="Langkah 1 dari 4"
        title="Nama Sesi Tagihan"
        subtitle="Beri nama acara makan bersama. Tekan Enter untuk langsung pindah ke kolom Anggota."
        headerAction={
          <span
            className={`badge-status ${isBillNameValid ? 'badge-ready' : 'badge-neutral'}`}
          >
            {isBillNameValid ? 'Terisi' : 'Wajib Diisi'}
          </span>
        }
      >
        <div className="session-primary-field">
          <FormField
            id="bill-name"
            label="Nama tagihan"
            placeholder="Contoh: Makan Malam di Warung Bu Broto"
            value={billName}
            onChange={(e) => {
              setBillName(e.target.value)
              if (billNameTouched && e.target.value.trim() !== '') {
                setCalcNotice(null)
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                memberInputRef.current?.focus()
              }
            }}
            onBlur={() => setBillNameTouched(true)}
            error={
              billNameHasError
                ? 'Nama sesi belum diisi. Ketik nama acara atau pilih salah satu contoh di bawah.'
                : undefined
            }
            helperText={
              !billNameHasError
                ? 'Nama ini akan menjadi judul saat rincian pembayaran disalin ke grup.'
                : undefined
            }
            required
          />

          {/* Quick-fill suggestion chips agar pengguna tidak perlu mengetik panjang */}
          <div
            className="quick-suggestion-row"
            aria-label="Contoh nama sesi cepat"
          >
            <span className="quick-suggestion-label">Isi cepat:</span>
            {SESSION_NAME_SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                className={`quick-suggestion-chip ${billName === suggestion ? 'is-active' : ''}`}
                onClick={() => {
                  setBillName(suggestion)
                  setBillNameTouched(false)
                  setCalcNotice(null)
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Progressive Disclosure: Tanggal & Info Rekening hanya dibuka jika dibutuhkan */}
        <div className="progressive-disclosure-wrap">
          <button
            type="button"
            className="btn-disclosure-toggle"
            onClick={() => setShowOptionalSessionDetails((prev) => !prev)}
            aria-expanded={showOptionalSessionDetails}
          >
            <span>
              {showOptionalSessionDetails
                ? '− Sembunyikan Tanggal & Info Rekening (Opsional)'
                : '+ Tambah Tanggal & Info Rekening Bank/E-Wallet (Opsional)'}
            </span>
          </button>

          {showOptionalSessionDetails && (
            <div className="info-form-grid optional-details-panel">
              <FormField
                id="bill-note"
                label="Info Rekening / Catatan Pembayaran (Opsional)"
                placeholder="Contoh: Transfer ke Andi (BCA 123456xxxx / GoPay 0812xxxx)"
                value={billNote}
                onChange={(e) => setBillNote(e.target.value)}
                helperText="Otomatis disertakan pada pesan rincian yang disalin ke WhatsApp."
              />

              <FormField
                id="bill-date"
                label="Tanggal Sesi (Opsional)"
                type="date"
                value={billDate}
                onChange={(e) => setBillDate(e.target.value)}
                helperText="Opsional: membantu mencatat tanggal transaksi."
              />
            </div>
          )}
        </div>
      </Card>

      <Card
        id="step-2"
        stepBadge="Langkah 2 dari 4"
        title="Anggota yang Ikut Patungan"
        subtitle="Ketik nama teman lalu tekan Enter. Anda bisa mengetik beberapa nama sekaligus dipisahkan koma (misal: Andi, Budi, Citra)."
        headerAction={
          <span
            className={`badge-status ${members.length > 0 ? 'badge-ready' : 'badge-neutral'}`}
          >
            {members.length > 0 ? `${members.length} Orang` : 'Belum Ada'}
          </span>
        }
      >
        <div className="member-input-row">
          <FormField
            ref={memberInputRef}
            id={memberInputId}
            label="Nama Anggota"
            placeholder="Contoh: Andi (atau ketik: Andi, Budi, Citra lalu tekan Enter)"
            value={newMemberName}
            onChange={(e) => {
              setNewMemberName(e.target.value)
              if (memberError) setMemberError(null)
              if (memberSuccessHint) setMemberSuccessHint(null)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddMember()
              }
            }}
          />
          <Button
            variant="navy"
            type="button"
            onClick={handleAddMember}
            aria-label="Tambah anggota ke daftar"
          >
            + Tambah Anggota
          </Button>
        </div>

        {memberSuccessHint && (
          <p className="inline-success-feedback" role="status">
            {memberSuccessHint}
          </p>
        )}

        {memberError && (
          <p className="form-error" role="alert">
            {memberError}
          </p>
        )}

        {/* Inline Edit Member Panel (jika sedang mengedit nama anggota) */}
        {editingMemberOldName && (
          <div
            className="inline-edit-bar"
            role="region"
            aria-label="Edit nama anggota"
          >
            <span className="inline-edit-label">
              Ubah nama <strong>{editingMemberOldName}</strong>:
            </span>
            <input
              type="text"
              className="form-input inline-edit-input"
              value={editingMemberNewName}
              onChange={(e) => setEditingMemberNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  saveEditMember()
                } else if (e.key === 'Escape') {
                  setEditingMemberOldName(null)
                }
              }}
              aria-label="Nama anggota baru"
            />
            <Button variant="primary" size="sm" onClick={saveEditMember}>
              Simpan
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEditingMemberOldName(null)}
            >
              Batal
            </Button>
          </div>
        )}

        {members.length === 0 ? (
          <div className="empty-state" role="status">
            <strong>Belum ada anggota yang ditambahkan.</strong> Ketik nama
            teman pada kolom di atas lalu tekan <strong>Enter</strong> atau
            klik tombol <strong>+ Tambah Anggota</strong>.
          </div>
        ) : (
          <>
            <div className="member-chips" aria-label="Daftar anggota terdaftar">
              {members.map((member) => {
                const assignedCount = menuItems.filter((it) =>
                  it.assignedMembers.includes(member),
                ).length
                return (
                  <span key={member} className="member-chip">
                    <span className="member-avatar" aria-hidden="true">
                      {member.charAt(0).toUpperCase()}
                    </span>
                    <span className="member-name">{member}</span>
                    <span className="member-item-count">
                      {assignedCount} menu
                    </span>
                    <button
                      type="button"
                      className="member-edit-btn"
                      onClick={() => startEditMember(member)}
                      aria-label={`Ubah nama anggota ${member}`}
                      title={`Ubah nama ${member}`}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="member-delete"
                      onClick={() => handleRemoveMember(member)}
                      aria-label={`Hapus anggota ${member}`}
                      title={`Hapus ${member}`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </button>
                  </span>
                )
              })}
            </div>
          </>
        )}
      </Card>

      <Card
        id="step-3"
        stepBadge="Langkah 3 dari 4"
        title="Tambah Menu & Pilih Pemesan"
        subtitle="Masukkan nama menu dan harga, centang siapa yang memesan, lalu tekan Enter untuk menambahkan."
        headerAction={
          <span
            className={`badge-status ${menuItems.length > 0 ? 'badge-ready' : 'badge-neutral'}`}
          >
            {menuItems.length > 0 ? `${menuItems.length} Menu` : '0 Menu'}
          </span>
        }
      >
        <div className="menu-entry-box">
          <div className="menu-form-grid">
            <FormField
              ref={itemNameInputRef}
              id={itemNameInputId}
              label={
                editingItemId
                  ? 'Edit Nama Menu / Pesanan'
                  : 'Nama Menu / Pesanan'
              }
              placeholder="Contoh: Nasi Goreng Spesial"
              value={newItemName}
              onChange={(e) => {
                setNewItemName(e.target.value)
                if (itemError) setItemError(null)
                if (itemSuccessHint) setItemSuccessHint(null)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  if (!newItemPrice.trim()) {
                    itemPriceInputRef.current?.focus()
                  } else {
                    handleAddOrSaveMenuItem()
                  }
                }
              }}
            />

            <FormField
              ref={itemPriceInputRef}
              id={itemPriceInputId}
              label="Harga Menu (Rp)"
              type="number"
              min={0}
              step="any"
              placeholder="Contoh: 25000"
              value={newItemPrice}
              onChange={(e) => {
                setNewItemPrice(e.target.value)
                if (itemError) setItemError(null)
                if (itemSuccessHint) setItemSuccessHint(null)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddOrSaveMenuItem()
                }
              }}
              labelSuffix={
                showPricePreview ? (
                  <span className="inline-price-preview tabular-nums">
                    {formatRupiah(parsedPricePreview)}
                  </span>
                ) : undefined
              }
            />

            <div className="menu-form-btn-wrap">
              <Button
                variant={editingItemId ? 'primary' : 'navy'}
                type="button"
                onClick={handleAddOrSaveMenuItem}
                aria-label={
                  editingItemId
                    ? 'Simpan perubahan menu'
                    : 'Tambah pesanan ke daftar menu'
                }
              >
                {editingItemId ? '✓ Simpan Menu' : '+ Tambah Menu'}
              </Button>
              {editingItemId && (
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={handleCancelEditMenuItem}
                >
                  Batal
                </Button>
              )}
            </div>
          </div>

          {members.length === 0 ? (
            <div className="assignee-empty-notice">
              <svg
                className="inline-ui-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <span>
                Tambahkan anggota di <strong>Langkah 2</strong> terlebih dahulu
                agar Anda bisa memilih pemesan menu ini.
              </span>
            </div>
          ) : (
            <div className="assignee-picker-bar">
              <div className="assignee-picker-header">
                <div className="assignee-picker-title-group">
                  <span className="assignee-picker-label">
                    Pemesan menu ini:
                  </span>
                  <span
                    className={`assignee-mode-badge ${
                      activeNewAssignees.length > 1
                        ? 'is-shared'
                        : activeNewAssignees.length === 1
                          ? 'is-individual'
                          : 'is-empty'
                    }`}
                  >
                    {activeNewAssignees.length === 0
                      ? 'Belum ada pemesan dipilih'
                      : activeNewAssignees.length === 1
                        ? `Menu Individu: ${activeNewAssignees[0]}`
                        : activeNewAssignees.length === members.length
                          ? `Menu Bersama: Semua (${members.length} orang)`
                          : `Menu Bersama: ${activeNewAssignees.length} orang (${activeNewAssignees.join(', ')})`}
                  </span>
                </div>

                <div className="assignee-quick-actions">
                  <button
                    type="button"
                    className={`btn-quick-select ${isAllSelectedForNew ? 'is-active' : ''}`}
                    onClick={handleSelectAllForNew}
                  >
                    Pilih Semua ({members.length})
                  </button>
                  {activeNewAssignees.length > 0 && (
                    <button
                      type="button"
                      className="btn-quick-clear"
                      onClick={handleClearAllForNew}
                    >
                      Kosongkan
                    </button>
                  )}
                </div>
              </div>

              <div
                className="assignee-checkbox-grid"
                role="group"
                aria-label="Pilih anggota yang memesan menu ini"
              >
                {members.map((member) => {
                  const isChecked = activeNewAssignees.includes(member)
                  return (
                    <button
                      key={member}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      className={`checkbox-chip ${isChecked ? 'is-checked' : ''}`}
                      onClick={() => toggleNewItemAssignee(member)}
                    >
                      <span className="checkbox-box" aria-hidden="true">
                        {isChecked ? '✓' : ''}
                      </span>
                      <span>{member}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {itemError && (
          <p className="form-error" role="alert">
            {itemError}
          </p>
        )}

        {!itemError && itemSuccessHint && (
          <p className="inline-success-feedback" role="status">
            {itemSuccessHint}
          </p>
        )}

        {menuItems.length === 0 ? (
          <div className="empty-state" role="status">
            <strong>Belum ada menu pesanan.</strong> Ketik nama makanan/minuman
            dan harganya di atas, pastikan pemesannya sudah tercentang, lalu
            tekan <strong>Enter</strong> atau klik{' '}
            <strong>+ Tambah Menu</strong>.
          </div>
        ) : (
          <>
            <div className="menu-cards-list-header">
              <span className="menu-cards-list-title">
                Daftar Pesanan Tercatat ({menuItems.length} Menu)
              </span>
              <span className="menu-cards-list-caption">
                Klik kotak centang nama anggota pada menu mana pun untuk
                mengubah pemesan secara langsung.
              </span>
            </div>

            <div
              className="menu-order-cards-list"
              aria-label="Daftar menu pesanan dan alokasi pemesan"
            >
              {menuItems.map((item, idx) => {
                const validAssigned = item.assignedMembers.filter((m) =>
                  members.includes(m),
                )
                const effectiveAssigned = validAssigned
                const hasNoAssignee = effectiveAssigned.length === 0
                const isShared = effectiveAssigned.length > 1
                const perPersonShare =
                  effectiveAssigned.length > 0
                    ? Math.round(item.price / effectiveAssigned.length)
                    : item.price

                return (
                  <div
                    key={item.id}
                    className={`menu-order-card ${hasNoAssignee ? 'has-no-assignee' : ''}`}
                  >
                    <div className="menu-order-card-top">
                      <div className="menu-order-title-group">
                        <span className="menu-order-index tabular-nums">
                          #{idx + 1}
                        </span>
                        <div>
                          <div className="menu-order-name-row">
                            <strong className="menu-order-name">
                              {item.name}
                            </strong>
                            <span
                              className={`menu-split-badge ${
                                hasNoAssignee
                                  ? 'is-unassigned'
                                  : isShared
                                    ? 'is-shared'
                                    : 'is-individual'
                              }`}
                            >
                              {hasNoAssignee
                                ? 'Belum ada pemesan'
                                : isShared
                                  ? `Menu Bersama (${effectiveAssigned.length} org, ~${formatRupiah(perPersonShare)}/org)`
                                  : `Individu: ${effectiveAssigned[0]}`}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="menu-order-right-group">
                        <strong className="menu-order-price tabular-nums">
                          {formatRupiah(item.price)}
                        </strong>
                        <div className="row-action-btns">
                          <button
                            type="button"
                            className="btn-edit-item"
                            onClick={() => handleStartEditMenuItem(item)}
                            aria-label={`Edit menu ${item.name}`}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-delete-item"
                            onClick={() => handleRemoveMenuItem(item.id)}
                            aria-label={`Hapus menu ${item.name}`}
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Baris Checkbox Pemesan pada Kartu Menu */}
                    <div className="menu-order-assignees-bar">
                      <div className="menu-order-assignees-label-row">
                        <span className="menu-order-assignees-label">
                          Pemesan menu ini (klik untuk centang/batal):
                        </span>
                        {members.length > 1 &&
                          effectiveAssigned.length < members.length && (
                            <button
                              type="button"
                              className="row-all-toggle"
                              onClick={() => handleAssignAllRow(item.id)}
                            >
                              ✓ Pilih Semua ({members.length})
                            </button>
                          )}
                      </div>

                      {members.length === 0 ? (
                        <span className="text-muted-sm">
                          Tambahkan anggota di Langkah 2 terlebih dahulu.
                        </span>
                      ) : (
                        <div
                          className="row-assignee-chips"
                          role="group"
                          aria-label={`Pemesan untuk ${item.name}`}
                        >
                          {members.map((member) => {
                            const active = effectiveAssigned.includes(member)
                            return (
                              <button
                                key={member}
                                type="button"
                                role="checkbox"
                                aria-checked={active}
                                className={`row-member-checkbox ${active ? 'is-on' : 'is-off'}`}
                                onClick={() =>
                                  handleToggleRowAssignee(item.id, member)
                                }
                              >
                                <span
                                  className="row-checkbox-square"
                                  aria-hidden="true"
                                >
                                  {active ? '✓' : ''}
                                </span>
                                <span>{member}</span>
                              </button>
                            )
                          })}
                        </div>
                      )}

                      {hasNoAssignee && (
                        <p className="menu-unassigned-alert" role="alert">
                          <svg
                            className="inline-ui-icon"
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                            <path d="M12 9v4" />
                            <path d="M12 17h.01" />
                          </svg>
                          <span>
                            Menu ini belum memiliki pemesan. Pilih minimal 1
                            anggota di atas atau klik <strong>Hapus</strong>.
                          </span>
                        </p>
                      )}

                      {rowAssigneeHint?.itemId === item.id && (
                        <p className="row-assignee-hint" role="status">
                          <svg
                            className="inline-ui-icon"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 16v-4" />
                            <path d="M12 8h.01" />
                          </svg>{' '}
                          {rowAssigneeHint.message}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="menu-summary-bar">
              <span>
                ✓ Total <strong>{menuItems.length} menu</strong> tercatat
              </span>
              <span className="tabular-nums">
                Subtotal Pesanan:{' '}
                <strong>
                  {unassignedMenus.length > 0
                    ? 'Menunggu pilihan pemesan'
                    : formatRupiah(menuSubtotal)}
                </strong>
              </span>
            </div>
          </>
        )}
      </Card>

      <Card
        id="step-4"
        stepBadge="Langkah 4 dari 4 (Opsional)"
        title="Pajak, Service Charge & Diskon"
        subtitle="Nilai awal Rp0. Jika struk memiliki pajak atau diskon, pilih preset di bawah agar dibagi proporsional."
        headerAction={
          <span
            className={`badge-status ${hasChargeErrors ? 'badge-error' : 'badge-neutral'}`}
          >
            {hasChargeErrors
              ? 'Input Tidak Valid'
              : hasActiveCharges
                ? 'Aktif (Proporsional)'
                : 'Default: Rp0'}
          </span>
        }
      >
        {draftChargeWarning && (
          <div className="menu-unassigned-alert" role="status">
            <span>{draftChargeWarning}</span>
          </div>
        )}

        {/* Quick Preset Bar untuk kemudahan tanpa perlu ketik manual */}
        <div className="charges-quick-bar">
          <span className="charges-quick-label">Pengaturan Cepat:</span>
          <div className="charges-quick-buttons">
            <button
              type="button"
              className={`charge-quick-btn ${!hasActiveCharges && !hasChargeErrors ? 'is-active' : ''}`}
              onClick={() => {
                setTaxPercent('0')
                setServicePercent('0')
                setDiscountValue('0')
                setDraftChargeWarning(null)
                setCalcNotice(null)
              }}
            >
              Tanpa Pajak / Diskon (Rp0)
            </button>
            <button
              type="button"
              className={`charge-quick-btn ${!hasChargeErrors && taxPercent === '10' && servicePercent === '0' ? 'is-active' : ''}`}
              onClick={() => {
                setTaxPercent('10')
                setServicePercent('0')
                setDraftChargeWarning(null)
                setCalcNotice(null)
              }}
            >
              + Pajak PB1 10%
            </button>
            <button
              type="button"
              className={`charge-quick-btn ${!hasChargeErrors && taxPercent === '10' && servicePercent === '5' ? 'is-active' : ''}`}
              onClick={() => {
                setTaxPercent('10')
                setServicePercent('5')
                setDraftChargeWarning(null)
                setCalcNotice(null)
              }}
            >
              + PB1 10% &amp; Service 5%
            </button>
            <button
              type="button"
              className="charge-quick-btn is-outline"
              onClick={() => {
                if (chargesPanelVisible && hasChargeErrors) {
                  setCalcNotice(
                    `Perbaiki kesalahan biaya terlebih dahulu: ${firstChargeError}`,
                  )
                  return
                }
                setShowCustomCharges((prev) => !prev)
              }}
              aria-expanded={chargesPanelVisible}
            >
              {chargesPanelVisible ? (
                'Sembunyikan Kolom Manual'
              ) : (
                <>
                  <svg
                    className="inline-ui-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="4" x2="4" y1="21" y2="14" />
                    <line x1="4" x2="4" y1="10" y2="3" />
                    <line x1="12" x2="12" y1="21" y2="12" />
                    <line x1="12" x2="12" y1="8" y2="3" />
                    <line x1="20" x2="20" y1="21" y2="16" />
                    <line x1="20" x2="20" y1="12" y2="3" />
                    <line x1="2" x2="6" y1="14" y2="14" />
                    <line x1="10" x2="14" y1="8" y2="8" />
                    <line x1="18" x2="22" y1="16" y2="16" />
                  </svg>
                  <span>Atur Angka Manual</span>
                </>
              )}
            </button>
          </div>
        </div>

        {chargesPanelVisible && (
          <div className="charges-grid">
            {/* Pajak PB1 */}
            <div className={`charge-box ${taxError ? 'has-error' : ''}`.trim()}>
              <div className="charge-box-top">
                <label htmlFor="tax-percent" className="form-label">
                  Pajak Restoran / PB1 (%)
                </label>
                <div className="preset-pills">
                  {['0', '10', '11'].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`preset-pill ${taxPercent === val ? 'is-active' : ''}`}
                      onClick={() => {
                        setTaxPercent(val)
                        setDraftChargeWarning(null)
                      }}
                    >
                      {val}%
                    </button>
                  ))}
                </div>
              </div>
              <input
                ref={taxInputRef}
                id="tax-percent"
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                className="form-input tabular-nums"
                value={taxPercent}
                aria-invalid={Boolean(taxError)}
                aria-describedby={taxError ? 'tax-percent-error' : undefined}
                onChange={(e) => {
                  setTaxPercent(e.target.value)
                  if (draftChargeWarning) setDraftChargeWarning(null)
                  if (calcNotice) setCalcNotice(null)
                }}
                onBlur={() => {
                  if (taxPercent.trim() === '') setTaxPercent('0')
                }}
              />
              {taxError ? (
                <p id="tax-percent-error" className="form-error" role="alert">
                  {taxError}
                </p>
              ) : (
                <span className="charge-helper tabular-nums">
                  Tambahan Pajak:{' '}
                  {livePreviewCalc
                    ? `+${formatRupiah(livePreviewCalc.taxAmount)}`
                    : 'Menunggu perbaikan input biaya'}
                </span>
              )}
            </div>

            {/* Biaya Layanan */}
            <div
              className={`charge-box ${serviceError ? 'has-error' : ''}`.trim()}
            >
              <div className="charge-box-top">
                <label htmlFor="service-percent" className="form-label">
                  Service Charge / Layanan (%)
                </label>
                <div className="preset-pills">
                  {['0', '5', '7'].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`preset-pill ${servicePercent === val ? 'is-active' : ''}`}
                      onClick={() => {
                        setServicePercent(val)
                        setDraftChargeWarning(null)
                      }}
                    >
                      {val}%
                    </button>
                  ))}
                </div>
              </div>
              <input
                ref={serviceInputRef}
                id="service-percent"
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                className="form-input tabular-nums"
                value={servicePercent}
                aria-invalid={Boolean(serviceError)}
                aria-describedby={
                  serviceError ? 'service-percent-error' : undefined
                }
                onChange={(e) => {
                  setServicePercent(e.target.value)
                  if (draftChargeWarning) setDraftChargeWarning(null)
                  if (calcNotice) setCalcNotice(null)
                }}
                onBlur={() => {
                  if (servicePercent.trim() === '') setServicePercent('0')
                }}
              />
              {serviceError ? (
                <p
                  id="service-percent-error"
                  className="form-error"
                  role="alert"
                >
                  {serviceError}
                </p>
              ) : (
                <span className="charge-helper tabular-nums">
                  Tambahan Layanan:{' '}
                  {livePreviewCalc
                    ? `+${formatRupiah(livePreviewCalc.serviceAmount)}`
                    : 'Menunggu perbaikan input biaya'}
                </span>
              )}
            </div>

            {/* Diskon */}
            <div
              className={`charge-box ${discountError ? 'has-error' : ''}`.trim()}
            >
              <div className="charge-box-top">
                <label htmlFor="discount-value" className="form-label">
                  Diskon / Potongan Promo
                </label>
                <div className="preset-pills">
                  <button
                    type="button"
                    className={`preset-pill ${discountType === 'nominal' ? 'is-active' : ''}`}
                    onClick={() => {
                      setDiscountType('nominal')
                      setDiscountValue('0')
                      setDraftChargeWarning(null)
                    }}
                  >
                    Rp
                  </button>
                  <button
                    type="button"
                    className={`preset-pill ${discountType === 'percent' ? 'is-active' : ''}`}
                    onClick={() => {
                      setDiscountType('percent')
                      setDiscountValue('0')
                      setDraftChargeWarning(null)
                    }}
                  >
                    %
                  </button>
                </div>
              </div>
              <input
                ref={discountInputRef}
                id="discount-value"
                type="number"
                inputMode="decimal"
                min={0}
                max={discountType === 'percent' ? 100 : undefined}
                step="any"
                placeholder={
                  discountType === 'nominal' ? 'Contoh: 15000' : 'Contoh: 20'
                }
                className="form-input tabular-nums"
                value={discountValue}
                aria-invalid={Boolean(discountError)}
                aria-describedby={
                  discountError ? 'discount-value-error' : undefined
                }
                onChange={(e) => {
                  setDiscountValue(e.target.value)
                  if (draftChargeWarning) setDraftChargeWarning(null)
                  if (calcNotice) setCalcNotice(null)
                }}
                onBlur={() => {
                  if (discountValue.trim() === '') setDiscountValue('0')
                }}
              />
              {discountError ? (
                <p
                  id="discount-value-error"
                  className="form-error"
                  role="alert"
                >
                  {discountError}
                </p>
              ) : (
                <span className="charge-helper tabular-nums">
                  Potongan Diskon:{' '}
                  {livePreviewCalc
                    ? `-${formatRupiah(livePreviewCalc.discountAmount)}`
                    : 'Menunggu perbaikan input biaya'}
                </span>
              )}
            </div>
          </div>
        )}

        {menuItems.length > 0 && unassignedMenus.length === 0 && (
          livePreviewCalc ? (
            <div className="live-grand-total-strip">
              <div className="live-strip-breakdown tabular-nums">
                <span>
                  Subtotal {formatRupiah(livePreviewCalc.subtotalAmount)}
                </span>
                {livePreviewCalc.serviceAmount > 0 && (
                  <span>
                    + Layanan {formatRupiah(livePreviewCalc.serviceAmount)}
                  </span>
                )}
                {livePreviewCalc.taxAmount > 0 && (
                  <span>+ Pajak {formatRupiah(livePreviewCalc.taxAmount)}</span>
                )}
                {livePreviewCalc.discountAmount > 0 && (
                  <span>
                    - Diskon {formatRupiah(livePreviewCalc.discountAmount)}
                  </span>
                )}
              </div>
              <div className="live-strip-total tabular-nums">
                <span>Total Akhir Struk:</span>
                <strong>
                  <AnimatedRupiah
                    value={livePreviewCalc.totalAmount}
                    durationMs={220}
                  />
                </strong>
              </div>
            </div>
          ) : (
            <div className="menu-unassigned-alert" role="alert">
              <span>
                Pratinjau total akhir ditahan: perbaiki input pajak, layanan,
                atau diskon yang tidak valid di atas ({firstChargeError}).
              </span>
            </div>
          )
        )}
      </Card>

      {/* Alert Notice jika terjadi kendala saat klik tombol */}
      {calcNotice && (
        <div className="error-notice" role="alert">
          <div className="error-notice-content">
            <span className="error-notice-icon" aria-hidden="true">
              !
            </span>
            <p>{calcNotice}</p>
          </div>
          <button
            type="button"
            className="error-notice-close"
            onClick={() => setCalcNotice(null)}
            aria-label="Tutup pesan peringatan"
          >
            &times;
          </button>
        </div>
      )}

      {/* ====================================================================
          PANEL KESIAPAN HITUNG (H2) & TOMBOL AKSI (H1)
         ==================================================================== */}
      {isVariantB ? (
        <>
          <div
            id="calc-readiness-checklist"
            className={`readiness-panel ${isReadyToCalculate ? 'is-ready' : 'is-pending'}`}
            role="region"
            aria-label="Status Kesiapan Penghitungan Tagihan"
          >
            <div className="readiness-top-row">
              <div className="readiness-header">
                <span className="readiness-indicator-dot" aria-hidden="true">
                  {isReadyToCalculate ? '✓' : '!'}
                </span>
                <span className="readiness-title">
                  {isReadyToCalculate
                    ? 'Seluruh data lengkap. Ringkasan pembayaran di bawah diperbarui otomatis.'
                    : hasChargeErrors && metCount === 3
                      ? 'Perbaiki input pajak, layanan, atau diskon pada Langkah 4:'
                      : 'Lengkapi langkah berikut untuk menyelesaikan tagihan:'}
                </span>
              </div>
              <span className="readiness-counter-pill tabular-nums">
                {metCount}/3 Langkah Lengkap
              </span>
            </div>

            <ul className="readiness-list-inline">
              <li className={isBillNameValid ? 'item-met' : 'item-missing'}>
                <span className="check-icon" aria-hidden="true">
                  {isBillNameValid ? '✓' : '○'}
                </span>
                <span>
                  {isBillNameValid
                    ? 'Nama sesi tagihan terisi'
                    : 'Isi nama sesi tagihan (Langkah 1)'}
                </span>
              </li>
              <li className={isMembersValid ? 'item-met' : 'item-missing'}>
                <span className="check-icon" aria-hidden="true">
                  {isMembersValid ? '✓' : '○'}
                </span>
                <span>
                  {isMembersValid
                    ? `Anggota terdaftar (${members.length} orang)`
                    : 'Tambah minimal 1 anggota (Langkah 2)'}
                </span>
              </li>
              <li className={isMenuItemsValid ? 'item-met' : 'item-missing'}>
                <span className="check-icon" aria-hidden="true">
                  {isMenuItemsValid ? '✓' : '○'}
                </span>
                <span>
                  {isMenuItemsValid
                    ? `Menu & pemesan lengkap (${menuItems.length} item)`
                    : menuItems.length > 0 && unassignedMenus.length > 0
                      ? `Pilih pemesan untuk ${unassignedMenus.length} menu yang belum ada pemesan (Langkah 3)`
                      : 'Tambah minimal 1 menu pesanan (Langkah 3)'}
                </span>
              </li>
            </ul>
            {hasChargeErrors && (
              <p className="form-error" role="alert">
                {firstChargeError}
              </p>
            )}
          </div>

          <div className="form-actions-b">
            <Button
              variant="primary"
              size="lg"
              type="button"
              onClick={handleCalculate}
              id="btn-calculate"
              disabled={!isReadyToCalculate}
              aria-describedby="calc-readiness-checklist"
            >
              Lihat Ringkasan Pembayaran
            </Button>
            <button
              type="button"
              onClick={handleResetClick}
              id="btn-reset"
              className="btn-reset-ghost"
              aria-label="Kosongkan seluruh formulir tagihan"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              <span>Reset Form</span>
            </button>
          </div>
        </>
      ) : (
        /* Varian A (Baseline Kontrol Eksperimen) */
        <div className="form-actions-a">
          <Button
            variant="primary"
            type="button"
            onClick={handleCalculate}
            id="btn-calculate"
            disabled={hasChargeErrors}
          >
            Hitung Tagihan
          </Button>
          <Button
            variant="secondary"
            type="button"
            onClick={handleResetClick}
            id="btn-reset"
          >
            Reset Form
          </Button>
        </div>
      )}

      {showResetFeedback && (
        <p className="reset-feedback" role="status">
          ✓ Formulir telah dikosongkan ke kondisi awal.
        </p>
      )}

      <div ref={resultSectionRef}>
        {liveCalculationResult ? (
          <Card
            className="calc-result-card"
            stepBadge="Ringkasan Pembayaran (Otomatis)"
            title="Hasil Pembagian Tagihan"
            subtitle={`Sesi: ${liveCalculationResult.billName}${liveCalculationResult.billDate ? ` (${liveCalculationResult.billDate})` : ''}`}
            headerAction={
              <span className="badge-verified-zero">
                Selisih {formatRupiah(liveCalculationResult.discrepancy)}
              </span>
            }
          >
            {liveCalculationResult.billNote && (
              <div className="calc-note-box">
                <strong>Catatan / Info Pembayaran:</strong>{' '}
                {liveCalculationResult.billNote}
              </div>
            )}

            <div className="calc-grid">
              <div className="calc-stat-card navy-highlight">
                <div className="calc-stat-label">Total Tagihan Akhir</div>
                <div className="calc-stat-value tabular-nums">
                  <AnimatedRupiah
                    value={liveCalculationResult.totalAmount}
                    durationMs={240}
                  />
                </div>
                <div className="calc-stat-sub tabular-nums">
                  Subtotal {formatRupiah(liveCalculationResult.subtotalAmount)}
                  {liveCalculationResult.taxAmount > 0
                    ? ` + PB1 ${formatRupiah(liveCalculationResult.taxAmount)}`
                    : ''}
                  {liveCalculationResult.serviceAmount > 0
                    ? ` + Layanan ${formatRupiah(liveCalculationResult.serviceAmount)}`
                    : ''}
                  {liveCalculationResult.discountAmount > 0
                    ? ` - Diskon ${formatRupiah(liveCalculationResult.discountAmount)}`
                    : ''}
                </div>
              </div>

              <div className="calc-stat-card">
                <div className="calc-stat-label">Peserta &amp; Item Menu</div>
                <div className="calc-stat-value tabular-nums">
                  {liveCalculationResult.memberCount} Orang •{' '}
                  {liveCalculationResult.itemCount} Menu
                </div>
                <div className="calc-stat-sub">
                  {liveCalculationResult.activeMemberCount} anggota memiliki
                  pesanan aktif
                </div>
              </div>

              <div className="calc-stat-card highlight">
                <div className="calc-stat-label">Rata-Rata / Orang</div>
                <div className="calc-stat-value tabular-nums">
                  <AnimatedRupiah
                    value={liveCalculationResult.splitPerPerson}
                    durationMs={240}
                  />
                </div>
                <div className="calc-stat-sub">
                  Dibayar sesuai pesanan riil masing-masing
                </div>
              </div>
            </div>

            {/* Kartu Rincian Konsumsi per Anggota */}
            <div className="member-breakdown-header">
              <h3 className="calc-detail-title">
                Rincian Pembayaran Masing-Masing Anggota
              </h3>
              <span className="calc-detail-caption">
                Setiap orang hanya membayar menu yang dipesan + porsi pajak,
                layanan &amp; diskon secara proporsional.
              </span>
            </div>

            <div className="member-breakdown-grid">
              {liveCalculationResult.memberBreakdowns.map((m) => (
                <div key={m.memberName} className="person-receipt-card">
                  <div className="person-receipt-top">
                    <div className="person-identity">
                      <span className="member-avatar" aria-hidden="true">
                        {m.memberName.charAt(0).toUpperCase()}
                      </span>
                      <div>
                        <div className="person-name">{m.memberName}</div>
                        <div className="person-share-pct tabular-nums">
                          Porsi konsumsi: {(m.proportionRatio * 100).toFixed(1)}
                          %
                        </div>
                      </div>
                    </div>
                    <div className="person-total-box tabular-nums">
                      <span className="person-total-label">Harus Dibayar</span>
                      <strong className="person-total-amount">
                        <AnimatedRupiah
                          value={m.finalTotal}
                          durationMs={220}
                        />
                      </strong>
                    </div>
                  </div>

                  {m.items.length === 0 ? (
                    <p className="person-no-order">
                      Belum ada menu yang dialokasikan untuk {m.memberName}{' '}
                      (Rp0).
                    </p>
                  ) : (
                    <>
                      <ul className="person-item-list">
                        {m.items.map((it) => (
                          <li key={it.itemId} className="person-item-row">
                            <span className="person-item-name">
                              {it.itemName}
                              {it.isShared && (
                                <span className="person-shared-pill">
                                  Patungan 1/{it.sharedWithCount}
                                </span>
                              )}
                            </span>
                            <span className="person-item-price tabular-nums">
                              {formatRupiah(it.roundedShare)}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="person-sub-footer tabular-nums">
                        <div className="person-sub-line">
                          <span>Subtotal Pesanan</span>
                          <span>{formatRupiah(m.subtotal)}</span>
                        </div>
                        {m.serviceShare > 0 && (
                          <div className="person-sub-line">
                            <span>
                              + Biaya Layanan (
                              {liveCalculationResult.servicePercent}%)
                            </span>
                            <span>+{formatRupiah(m.serviceShare)}</span>
                          </div>
                        )}
                        {m.taxShare > 0 && (
                          <div className="person-sub-line">
                            <span>
                              + Pajak PB1 ({liveCalculationResult.taxPercent}%)
                            </span>
                            <span>+{formatRupiah(m.taxShare)}</span>
                          </div>
                        )}
                        {m.discountShare > 0 && (
                          <div className="person-sub-line is-discount">
                            <span>- Diskon Proporsional</span>
                            <span>-{formatRupiah(m.discountShare)}</span>
                          </div>
                        )}
                        {m.roundingAdjustment !== 0 && (
                          <div className="person-sub-line">
                            <span>Penyesuaian Pembulatan Rp0</span>
                            <span>
                              {m.roundingAdjustment > 0 ? '+' : ''}
                              {formatRupiah(m.roundingAdjustment)}
                            </span>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Action bar ringkasan */}
            <div className="result-actions-bar">
              <Button
                variant="primary"
                size="lg"
                type="button"
                id="btn-copy-summary"
                className={copySuccess ? 'btn-copied' : ''}
                onClick={handleCopySummary}
              >
                {copySuccess ? (
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                ) : (
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                )}
                <span>
                  {copySuccess
                    ? 'Berhasil Disalin ke Clipboard'
                    : 'Salin Rincian (WhatsApp / Pesan)'}
                </span>
              </Button>

              <Button
                variant="secondary"
                type="button"
                onClick={() =>
                  formTopRef.current?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Kembali ke Atas / Edit Data
              </Button>

              <Button
                variant="outline"
                type="button"
                onClick={handleResetClick}
              >
                Buat Tagihan Baru
              </Button>
            </div>

            {copySuccess && (
              <div className="copy-toast-banner" role="status">
                ✓ Teks rincian pembayaran lengkap sudah disalin ke clipboard.
                Anda dapat langsung menempelkannya (Paste) ke grup WhatsApp,
                LINE, atau Telegram.
              </div>
            )}
          </Card>
        ) : members.length > 0 &&
          menuItems.length > 0 &&
          unassignedMenus.length > 0 ? (
          <div className="live-result-warning-guide" role="alert">
            <strong>Perhitungan Tagihan Ditahan:</strong> Terdapat{' '}
            <strong>{unassignedMenus.length} menu</strong> yang belum memiliki
            pemesan ({unassignedMenus.map((m) => m.name).join(', ')}). Pilih
            minimal 1 pemesan baru pada <strong>Langkah 3</strong> atau hapus
            menu tersebut agar total tagihan dapat dihitung tanpa membebankan
            biaya secara diam-diam ke anggota lain.
          </div>
        ) : members.length > 0 &&
          menuItems.length > 0 &&
          hasChargeErrors ? (
          <div className="live-result-warning-guide" role="alert">
            <strong>Perhitungan Tagihan Ditahan:</strong> Input pajak, layanan,
            atau diskon pada <strong>Langkah 4</strong> tidak valid (
            {firstChargeError}). Perbaiki nilai tersebut agar total tagihan
            dapat dihitung secara akurat.
          </div>
        ) : (
          <div className="live-result-empty-guide" role="status">
            <strong>Ringkasan Pembayaran Otomatis:</strong> Setelah Anda
            menambahkan minimal <strong>1 anggota</strong> dan{' '}
            <strong>1 menu pesanan</strong>, rincian pembayaran per orang akan
            langsung tampil otomatis di bagian ini tanpa perlu menghitung
            manual.
          </div>
        )}
      </div>

      {isVariantB && showResetModal && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={handleCancelReset}
        >
          <div
            ref={resetModalRef}
            className="modal-container"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-dialog-title"
            aria-describedby="reset-dialog-desc"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-icon-wrap" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                </svg>
              </div>
              <h2 id="reset-dialog-title" className="modal-title">
                Kosongkan Seluruh Formulir?
              </h2>
            </div>

            <p id="reset-dialog-desc" className="modal-desc">
              Apakah Anda yakin ingin mengosongkan seluruh formulir sesi ini?
              Nama tagihan, seluruh <strong>daftar anggota</strong> (
              {members.length} orang), dan seluruh{' '}
              <strong>daftar menu pesanan</strong> ({menuItems.length} item)
              yang telah dimasukkan akan dihapus secara permanen.
            </p>

            <div className="modal-actions">
              <Button
                variant="secondary"
                type="button"
                onClick={handleCancelReset}
                autoFocus
              >
                Batal
              </Button>
              <button
                type="button"
                onClick={executeReset}
                className="btn btn-danger btn-md"
                id="btn-confirm-reset"
              >
                Ya, Kosongkan Form
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default CreateBill
