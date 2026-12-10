export interface MenuItem {
  id: string
  name: string
  price: number
  assignedMembers: string[]
}

export type DiscountType = 'nominal' | 'percent'

export interface AdditionalChargesInput {
  taxPercent: number
  servicePercent: number
  discountType: DiscountType
  discountValue: number
}

export interface MemberItemShare {
  itemId: string
  itemName: string
  itemTotalPrice: number
  sharedWithCount: number
  isShared: boolean
  exactShare: number
  roundedShare: number
}

export interface MemberBreakdown {
  memberName: string
  items: MemberItemShare[]
  itemCount: number
  exactSubtotal: number
  subtotal: number
  proportionRatio: number
  taxShare: number
  serviceShare: number
  discountShare: number
  roundingAdjustment: number
  finalTotal: number
  hasOrders: boolean
}

export interface CalculationResult {
  billName: string
  billDate?: string
  billNote?: string
  members: string[]
  memberCount: number
  activeMemberCount: number
  itemCount: number
  subtotalAmount: number
  taxPercent: number
  taxAmount: number
  servicePercent: number
  serviceAmount: number
  discountType: DiscountType
  discountInput: number
  discountAmount: number
  totalAmount: number
  splitPerPerson: number // Rata-rata per anggota aktif (untuk kompatibilitas ringkasan cepat)
  discrepancy: number // Selalu 0 (Total individu - Total tagihan)
  memberBreakdowns: MemberBreakdown[]
}

export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(safeAmount)
}

/**
 * Membagikan target integer total ke daftar nilai pecahan non-negatif
 * menggunakan Largest Remainder Method (Hare-Niemeyer) sehingga jumlah
 * hasil pembulatan sama persis (selisih 0) dengan targetTotal.
 */
export function allocateByLargestRemainder(
  exactValues: number[],
  targetTotal: number,
): number[] {
  const n = exactValues.length
  if (n === 0) return []
  const roundedTarget = Math.max(0, Math.round(targetTotal))
  if (roundedTarget === 0) return new Array(n).fill(0)

  const sumExact = exactValues.reduce((acc, v) => acc + Math.max(0, v), 0)
  if (sumExact <= 0) {
    return new Array(n).fill(0)
  }

  // Skala nilai eksak agar totalnya sama dengan roundedTarget
  const scaled = exactValues.map(
    (v) => (Math.max(0, v) / sumExact) * roundedTarget,
  )
  const floors = scaled.map((v) => Math.floor(v + 1e-9))
  const currentSum = floors.reduce((a, b) => a + b, 0)
  const remainderCount = Math.round(roundedTarget - currentSum)

  if (remainderCount > 0) {
    const indices = scaled
      .map((v, idx) => ({
        idx,
        rem: v - floors[idx],
        val: exactValues[idx],
      }))
      .sort((a, b) => {
        if (Math.abs(b.rem - a.rem) > 1e-9) return b.rem - a.rem
        if (Math.abs(b.val - a.val) > 1e-9) return b.val - a.val
        return a.idx - b.idx
      })

    for (let k = 0; k < remainderCount && k < indices.length; k++) {
      floors[indices[k].idx] += 1
    }
  } else if (remainderCount < 0) {
    const toSubtract = Math.abs(remainderCount)
    const indices = scaled
      .map((v, idx) => ({
        idx,
        rem: v - floors[idx],
      }))
      .filter((x) => floors[x.idx] > 0)
      .sort((a, b) => a.rem - b.rem || b.idx - a.idx)

    for (let k = 0; k < toSubtract && k < indices.length; k++) {
      floors[indices[k].idx] -= 1
    }
  }

  return floors
}

export interface CalculateBillParams {
  billName: string
  billDate?: string
  billNote?: string
  members: string[]
  menuItems: MenuItem[]
  charges?: Partial<AdditionalChargesInput>
}

export interface ValidationIssue {
  field: 'billName' | 'members' | 'menuItems' | 'charges'
  message: string
}

export interface ChargeValidationErrors {
  taxError: string | null
  serviceError: string | null
  discountError: string | null
  hasError: boolean
}

/**
 * Memvalidasi satu kolom biaya tambahan (pajak %, layanan %, atau diskon Rp/%).
 * String kosong dianggap belum diisi (bernilai 0 saat dinormalisasi).
 */
export function getChargeFieldError(
  rawValue: string | number | undefined,
  label: string,
  isPercent: boolean,
): string | null {
  if (rawValue === undefined) return null
  if (typeof rawValue === 'string' && rawValue.trim() === '') return null

  const parsed = typeof rawValue === 'number' ? rawValue : Number(rawValue)
  if (!Number.isFinite(parsed)) {
    return `${label} harus berupa angka yang valid.`
  }
  if (parsed < 0) {
    return `${label} tidak boleh bernilai negatif.`
  }
  if (isPercent && parsed > 100) {
    return `${label} maksimal 100%.`
  }
  return null
}

/**
 * Memvalidasi seluruh input biaya tambahan secara konsisten antara UI dan kalkulasi.
 */
export function validateChargesInput(charges?: {
  taxPercent?: string | number
  servicePercent?: string | number
  discountType?: DiscountType
  discountValue?: string | number
}): ChargeValidationErrors {
  const discountIsPercent = charges?.discountType === 'percent'
  const taxError = getChargeFieldError(charges?.taxPercent, 'Pajak', true)
  const serviceError = getChargeFieldError(
    charges?.servicePercent,
    'Biaya layanan',
    true,
  )
  const discountError = getChargeFieldError(
    charges?.discountValue,
    'Diskon',
    discountIsPercent,
  )
  return {
    taxError,
    serviceError,
    discountError,
    hasError: Boolean(taxError || serviceError || discountError),
  }
}

export function validateBillInput(
  params: CalculateBillParams,
): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  if (!params.billName || !params.billName.trim()) {
    issues.push({
      field: 'billName',
      message: 'Nama sesi tagihan wajib diisi terlebih dahulu.',
    })
  }

  if (!params.members || params.members.length === 0) {
    issues.push({
      field: 'members',
      message:
        'Tambahkan minimal 1 anggota untuk menghitung pembagian tagihan.',
    })
  }

  if (!params.menuItems || params.menuItems.length === 0) {
    issues.push({
      field: 'menuItems',
      message:
        'Tambahkan minimal 1 menu pesanan untuk menghitung total tagihan.',
    })
  } else {
    for (const item of params.menuItems) {
      if (!item.name || !item.name.trim()) {
        issues.push({
          field: 'menuItems',
          message: 'Terdapat item menu dengan nama kosong.',
        })
        break
      }
      if (!Number.isFinite(item.price) || item.price <= 0) {
        issues.push({
          field: 'menuItems',
          message: `Harga untuk menu "${item.name}" harus lebih dari Rp0.`,
        })
        break
      }
      const validAssignees = (item.assignedMembers || []).filter((m) =>
        params.members.includes(m),
      )
      if (validAssignees.length === 0) {
        issues.push({
          field: 'menuItems',
          message: `Pilih minimal 1 anggota pemesan untuk menu "${item.name}".`,
        })
        break
      }
    }
  }

  const chargeErrors = validateChargesInput(params.charges)
  if (chargeErrors.taxError) {
    issues.push({ field: 'charges', message: chargeErrors.taxError })
  }
  if (chargeErrors.serviceError) {
    issues.push({ field: 'charges', message: chargeErrors.serviceError })
  }
  if (chargeErrors.discountError) {
    issues.push({ field: 'charges', message: chargeErrors.discountError })
  }

  return issues
}

/**
 * Fungsi perhitungan utama Share.Bill:
 * - Mendukung konsumsi riil individu & menu bersama (multi-member).
 * - Mendukung Pajak (PB1 %), Biaya Layanan (%), serta Diskon (Nominal Rp / %).
 * - Mengalokasikan pajak, layanan, dan diskon secara proporsional terhadap konsumsi tiap anggota.
 * - Menjamin selisih Rp0 antara penjumlahan tagihan individu dan total tagihan akhir.
 * - Menolak input biaya tambahan yang tidak valid secara eksplisit (tanpa clamp diam-diam).
 */
export function calculateBillBreakdown(
  params: CalculateBillParams,
): CalculationResult {
  const chargeErrors = validateChargesInput(params.charges)
  if (chargeErrors.hasError) {
    const firstError =
      chargeErrors.taxError ||
      chargeErrors.serviceError ||
      chargeErrors.discountError ||
      'Input pajak, biaya layanan, atau diskon tidak valid.'
    throw new Error(firstError)
  }

  const cleanMembers = params.members.map((m) => m.trim()).filter(Boolean)
  const memberSet = new Set(cleanMembers)

  const taxPercent = Number(params.charges?.taxPercent) || 0
  const servicePercent = Number(params.charges?.servicePercent) || 0
  const discountType: DiscountType =
    params.charges?.discountType === 'percent' ? 'percent' : 'nominal'
  const rawDiscountVal = Number(params.charges?.discountValue) || 0

  // Map untuk menampung item tiap anggota
  const memberItemsMap = new Map<string, MemberItemShare[]>()
  const memberExactSubtotalMap = new Map<string, number>()
  for (const m of cleanMembers) {
    memberItemsMap.set(m, [])
    memberExactSubtotalMap.set(m, 0)
  }

  let subtotalAmount = 0

  for (const item of params.menuItems) {
    const itemPrice = Math.max(0, Math.round(Number(item.price) || 0))
    if (itemPrice <= 0) continue

    // Jangan alihkan biaya diam-diam ke anggota lain jika item tidak memiliki pemesan valid
    const assignees = (item.assignedMembers || []).filter((m) =>
      memberSet.has(m),
    )

    if (assignees.length === 0) continue

    subtotalAmount += itemPrice
    const exactShare = itemPrice / assignees.length
    const isShared = assignees.length > 1

    // Distribusi bulat per-item untuk tampilan transparan
    const itemRoundedShares = allocateByLargestRemainder(
      new Array(assignees.length).fill(exactShare),
      itemPrice,
    )

    assignees.forEach((memberName, idx) => {
      const list = memberItemsMap.get(memberName) || []
      list.push({
        itemId: item.id,
        itemName: item.name,
        itemTotalPrice: itemPrice,
        sharedWithCount: assignees.length,
        isShared,
        exactShare,
        roundedShare: itemRoundedShares[idx],
      })
      memberItemsMap.set(memberName, list)
      memberExactSubtotalMap.set(
        memberName,
        (memberExactSubtotalMap.get(memberName) || 0) + exactShare,
      )
    })
  }

  // Hitung Diskon, Service Charge, dan Pajak di level tagihan
  const discountAmount =
    discountType === 'percent'
      ? Math.round((subtotalAmount * Math.min(100, rawDiscountVal)) / 100)
      : Math.min(subtotalAmount, Math.round(rawDiscountVal))

  const netAfterDiscount = Math.max(0, subtotalAmount - discountAmount)
  const serviceAmount = Math.round((subtotalAmount * servicePercent) / 100)
  const taxAmount = Math.round((netAfterDiscount * taxPercent) / 100)
  const totalAmount = netAfterDiscount + serviceAmount + taxAmount

  // Alokasi komponen per anggota menggunakan Largest Remainder Method
  const exactSubtotals = cleanMembers.map(
    (m) => memberExactSubtotalMap.get(m) || 0,
  )

  const roundedSubtotals = allocateByLargestRemainder(
    exactSubtotals,
    subtotalAmount,
  )
  const roundedDiscounts = allocateByLargestRemainder(
    exactSubtotals,
    discountAmount,
  )
  const roundedServices = allocateByLargestRemainder(
    exactSubtotals,
    serviceAmount,
  )
  const roundedTaxes = allocateByLargestRemainder(exactSubtotals, taxAmount)
  const roundedFinalTotals = allocateByLargestRemainder(
    exactSubtotals,
    totalAmount,
  )

  const memberBreakdowns: MemberBreakdown[] = cleanMembers.map(
    (memberName, idx) => {
      const exactSub = exactSubtotals[idx]
      const proportionRatio = subtotalAmount > 0 ? exactSub / subtotalAmount : 0
      const items = memberItemsMap.get(memberName) || []
      const sub = roundedSubtotals[idx]
      const disc = roundedDiscounts[idx]
      const srv = roundedServices[idx]
      const tax = roundedTaxes[idx]
      const finalTot = roundedFinalTotals[idx]

      // Selisih pembulatan komponen terhadap total akhir individu
      const componentSum = sub - disc + srv + tax
      const roundingAdj = finalTot - componentSum

      return {
        memberName,
        items,
        itemCount: items.length,
        exactSubtotal: exactSub,
        subtotal: sub,
        proportionRatio,
        taxShare: tax,
        serviceShare: srv,
        discountShare: disc,
        roundingAdjustment: roundingAdj,
        finalTotal: finalTot,
        hasOrders: items.length > 0,
      }
    },
  )

  const sumIndividualTotals = memberBreakdowns.reduce(
    (acc, m) => acc + m.finalTotal,
    0,
  )
  const discrepancy = totalAmount - sumIndividualTotals
  const activeMembers = memberBreakdowns.filter((m) => m.hasOrders).length
  const divisor = activeMembers > 0 ? activeMembers : cleanMembers.length || 1
  const splitPerPerson = Math.round(totalAmount / divisor)

  return {
    billName: params.billName.trim(),
    billDate: params.billDate?.trim() || undefined,
    billNote: params.billNote?.trim() || undefined,
    members: cleanMembers,
    memberCount: cleanMembers.length,
    activeMemberCount: activeMembers,
    itemCount: params.menuItems.length,
    subtotalAmount,
    taxPercent,
    taxAmount,
    servicePercent,
    serviceAmount,
    discountType,
    discountInput: rawDiscountVal,
    discountAmount,
    totalAmount,
    splitPerPerson,
    discrepancy,
    memberBreakdowns,
  }
}

/**
 * Menghasilkan teks ringkasan pembayaran rapi yang siap disalin ke WhatsApp / LINE / Telegram.
 */
export function formatShareableSummaryText(result: CalculationResult): string {
  const lines: string[] = []
  lines.push(`🧾 *RINCIAN TAGIHAN — SHARE.BILL*`)
  lines.push(`📌 *Sesi:* ${result.billName}`)
  if (result.billDate) {
    lines.push(`📅 *Tanggal:* ${result.billDate}`)
  }
  if (result.billNote) {
    lines.push(`📝 *Catatan:* ${result.billNote}`)
  }
  lines.push(`----------------------------------------`)

  result.memberBreakdowns.forEach((m, i) => {
    lines.push(`${i + 1}. *${m.memberName}* — *${formatRupiah(m.finalTotal)}*`)
    if (m.items.length === 0) {
      lines.push(`   • (Tidak memesan item)`)
    } else {
      for (const it of m.items) {
        const shareLabel = it.isShared
          ? ` (Patungan 1/${it.sharedWithCount})`
          : ''
        lines.push(
          `   • ${it.itemName}${shareLabel}: ${formatRupiah(it.roundedShare)}`,
        )
      }
      const extras: string[] = []
      if (m.taxShare > 0) extras.push(`Pajak +${formatRupiah(m.taxShare)}`)
      if (m.serviceShare > 0)
        extras.push(`Layanan +${formatRupiah(m.serviceShare)}`)
      if (m.discountShare > 0)
        extras.push(`Diskon -${formatRupiah(m.discountShare)}`)
      if (m.roundingAdjustment !== 0) {
        const sign = m.roundingAdjustment > 0 ? '+' : ''
        extras.push(`Pembulatan ${sign}${formatRupiah(m.roundingAdjustment)}`)
      }
      if (extras.length > 0) {
        lines.push(`   _(${extras.join(', ')})_`)
      }
    }
  })

  lines.push(`----------------------------------------`)
  lines.push(`Subtotal Menu: ${formatRupiah(result.subtotalAmount)}`)
  if (result.serviceAmount > 0) {
    lines.push(
      `Biaya Layanan (${result.servicePercent}%): +${formatRupiah(result.serviceAmount)}`,
    )
  }
  if (result.taxAmount > 0) {
    lines.push(
      `Pajak PB1 (${result.taxPercent}%): +${formatRupiah(result.taxAmount)}`,
    )
  }
  if (result.discountAmount > 0) {
    const discLabel =
      result.discountType === 'percent' ? ` (${result.discountInput}%)` : ''
    lines.push(`Diskon${discLabel}: -${formatRupiah(result.discountAmount)}`)
  }
  lines.push(`💰 *TOTAL TAGIHAN: ${formatRupiah(result.totalAmount)}*`)
  lines.push(`✅ _Terverifikasi akurat (Selisih Rp0) via Share.Bill_`)

  return lines.join('\n')
}
