import { useState, useId } from 'react'
import { Link } from 'react-router'
import Button from '../components/Button'
import Card from '../components/Card'
import FormField from '../components/FormField'

export interface MenuItem {
  id: string
  name: string
  price: number
}

export interface CalculationResult {
  billName: string
  totalAmount: number
  memberCount: number
  splitPerPerson: number
  members: string[]
  itemCount: number
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function CreateBill() {
  const memberInputId = useId()
  const itemNameInputId = useId()
  const itemPriceInputId = useId()

  // Sesi Tagihan
  const [billName, setBillName] = useState('')
  const [billNameTouched, setBillNameTouched] = useState(false)

  // Anggota
  const [members, setMembers] = useState<string[]>([])
  const [newMemberName, setNewMemberName] = useState('')
  const [memberError, setMemberError] = useState<string | null>(null)

  // Menu Pesanan
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [newItemName, setNewItemName] = useState('')
  const [newItemPrice, setNewItemPrice] = useState('')
  const [itemError, setItemError] = useState<string | null>(null)

  // Hasil Perhitungan & Feedback
  const [calcNotice, setCalcNotice] = useState<string | null>(null)
  const [calculationResult, setCalculationResult] =
    useState<CalculationResult | null>(null)
  const [showResetFeedback, setShowResetFeedback] = useState(false)

  // Validasi Nama Tagihan
  const billNameHasError = billNameTouched && billName.trim() === ''

  // 1. Tambah Anggota
  const handleAddMember = () => {
    const trimmed = newMemberName.trim()
    if (!trimmed) {
      setMemberError('Nama anggota tidak boleh kosong.')
      return
    }

    const isDuplicate = members.some(
      (m) => m.toLowerCase() === trimmed.toLowerCase(),
    )
    if (isDuplicate) {
      setMemberError(`Anggota dengan nama "${trimmed}" sudah ada.`)
      return
    }

    setMembers((prev) => [...prev, trimmed])
    setNewMemberName('')
    setMemberError(null)
    setCalcNotice(null)
    // Invalidate calculation if items changed
    if (calculationResult) {
      setCalculationResult(null)
    }
  }

  const handleRemoveMember = (nameToRemove: string) => {
    setMembers((prev) => prev.filter((m) => m !== nameToRemove))
    if (calculationResult) {
      setCalculationResult(null)
    }
  }

  // 2. Tambah Menu Pesanan
  const handleAddMenuItem = () => {
    const trimmedName = newItemName.trim()
    const parsedPrice = parseFloat(newItemPrice)

    if (!trimmedName) {
      setItemError('Nama menu tidak boleh kosong.')
      return
    }

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setItemError('Harga menu harus berupa angka lebih dari 0.')
      return
    }

    const newItem: MenuItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      price: parsedPrice,
    }

    setMenuItems((prev) => [...prev, newItem])
    setNewItemName('')
    setNewItemPrice('')
    setItemError(null)
    setCalcNotice(null)
    if (calculationResult) {
      setCalculationResult(null)
    }
  }

  const handleRemoveMenuItem = (idToRemove: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== idToRemove))
    if (calculationResult) {
      setCalculationResult(null)
    }
  }

  // 3. Hitung Tagihan
  const handleCalculate = () => {
    setBillNameTouched(true)
    setCalcNotice(null)

    if (!billName.trim()) {
      setCalcNotice('Mohon isi nama tagihan terlebih dahulu.')
      return
    }

    if (members.length === 0) {
      setCalcNotice(
        'Tambahkan minimal 1 anggota untuk menghitung pembagian tagihan.',
      )
      return
    }

    if (menuItems.length === 0) {
      setCalcNotice(
        'Tambahkan minimal 1 menu pesanan untuk menghitung total tagihan.',
      )
      return
    }

    const total = menuItems.reduce((acc, curr) => acc + curr.price, 0)
    const split = Math.round(total / members.length)

    setCalculationResult({
      billName: billName.trim(),
      totalAmount: total,
      memberCount: members.length,
      splitPerPerson: split,
      members: [...members],
      itemCount: menuItems.length,
    })
  }

  // 4. Reset Form
  const handleReset = () => {
    setBillName('')
    setBillNameTouched(false)
    setMembers([])
    setNewMemberName('')
    setMemberError(null)
    setMenuItems([])
    setNewItemName('')
    setNewItemPrice('')
    setItemError(null)
    setCalcNotice(null)
    setCalculationResult(null)
    setShowResetFeedback(true)

    setTimeout(() => {
      setShowResetFeedback(false)
    }, 3000)
  }

  const totalMenuPrice = menuItems.reduce((acc, curr) => acc + curr.price, 0)

  return (
    <main>
      <Link to="/" className="back-link">
        <span aria-hidden="true">&larr;</span> Kembali ke Beranda
      </Link>

      <h1>Buat Tagihan</h1>
      <p>
        Lengkapi informasi sesi pengeluaran, daftar teman yang ikut serta, dan
        menu pesanan untuk menghitung pembagian biaya secara adil.
      </p>

      {/* 1. Informasi Tagihan */}
      <Card title="1. Informasi Tagihan">
        <FormField
          id="bill-name"
          label="Nama tagihan"
          placeholder="Contoh: Makan bersama di Warung Bu Broto"
          value={billName}
          onChange={(e) => {
            setBillName(e.target.value)
            if (billNameTouched && e.target.value.trim() !== '') {
              setCalcNotice(null)
            }
          }}
          onBlur={() => setBillNameTouched(true)}
          error={billNameHasError ? 'Nama tagihan wajib diisi.' : undefined}
          helperText={
            !billNameHasError
              ? 'Beri nama untuk mengidentifikasi sesi tagihan ini.'
              : undefined
          }
          required
        />
      </Card>

      {/* 2. Daftar Anggota */}
      <Card
        title="2. Anggota Tagihan"
        subtitle="Daftarkan siapa saja yang ikut serta dalam sesi pengeluaran ini."
        headerAction={
          <span className="badge-mvp">
            {members.length > 0 ? `${members.length} Orang` : 'Belum Ada'}
          </span>
        }
      >
        <div className="member-input-row">
          <FormField
            id={memberInputId}
            label="Nama Anggota"
            placeholder="Contoh: Alex, Budi, atau Citra"
            value={newMemberName}
            onChange={(e) => {
              setNewMemberName(e.target.value)
              if (memberError) setMemberError(null)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddMember()
              }
            }}
            error={memberError || undefined}
          />
          <Button
            variant="secondary"
            type="button"
            onClick={handleAddMember}
            aria-label="Tambah anggota ke daftar"
          >
            + Tambah Anggota
          </Button>
        </div>

        {members.length === 0 ? (
          <div className="empty-state" role="status">
            Belum ada anggota yang ditambahkan. Masukkan nama teman yang ikut
            patungan di atas.
          </div>
        ) : (
          <div className="member-chips" aria-label="Daftar anggota terdaftar">
            {members.map((member) => (
              <span key={member} className="member-chip">
                <span className="member-avatar" aria-hidden="true">
                  {member.charAt(0).toUpperCase()}
                </span>
                <span className="member-name">{member}</span>
                <button
                  type="button"
                  className="member-delete"
                  onClick={() => handleRemoveMember(member)}
                  aria-label={`Hapus anggota ${member}`}
                  title={`Hapus ${member}`}
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        )}
      </Card>

      {/* 3. Daftar Menu Pesanan */}
      <Card
        title="3. Daftar Menu Pesanan"
        subtitle="Catat menu makanan, minuman, atau item pengeluaran beserta harganya."
        headerAction={
          <span className="badge-mvp">
            {menuItems.length > 0 ? `${menuItems.length} Item` : '0 Item'}
          </span>
        }
      >
        <div className="menu-form-grid">
          <FormField
            id={itemNameInputId}
            label="Nama Menu / Pesanan"
            placeholder="Contoh: Nasi Goreng Spesial"
            value={newItemName}
            onChange={(e) => {
              setNewItemName(e.target.value)
              if (itemError) setItemError(null)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddMenuItem()
              }
            }}
          />

          <FormField
            id={itemPriceInputId}
            label="Harga Satuan (Rp)"
            type="number"
            min={0}
            step={1000}
            placeholder="Contoh: 25000"
            value={newItemPrice}
            onChange={(e) => {
              setNewItemPrice(e.target.value)
              if (itemError) setItemError(null)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddMenuItem()
              }
            }}
          />

          <Button
            variant="secondary"
            type="button"
            onClick={handleAddMenuItem}
            aria-label="Tambah pesanan ke daftar menu"
          >
            + Tambah Menu
          </Button>
        </div>

        {itemError && (
          <p className="form-error" role="alert" style={{ marginTop: '8px' }}>
            {itemError}
          </p>
        )}

        {menuItems.length === 0 ? (
          <div className="empty-state" role="status">
            Belum ada menu pesanan. Masukkan nama menu dan harga pada kolom di
            atas.
          </div>
        ) : (
          <>
            <div className="menu-table-wrapper">
              <table
                className="menu-table"
                aria-label="Tabel rincian menu pesanan"
              >
                <thead>
                  <tr>
                    <th style={{ width: '40px', textAlign: 'center' }}>No</th>
                    <th>Nama Menu</th>
                    <th style={{ width: '160px' }}>Harga</th>
                    <th style={{ width: '80px', textAlign: 'center' }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.map((item, idx) => (
                    <tr key={item.id}>
                      <td style={{ textAlign: 'center' }}>{idx + 1}</td>
                      <td>
                        <strong>{item.name}</strong>
                      </td>
                      <td className="menu-price">{formatRupiah(item.price)}</td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          className="btn-delete-item"
                          onClick={() => handleRemoveMenuItem(item.id)}
                          aria-label={`Hapus menu ${item.name}`}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="menu-summary-bar">
              <span>Total {menuItems.length} menu pesanan</span>
              <span>Subtotal: {formatRupiah(totalMenuPrice)}</span>
            </div>
          </>
        )}
      </Card>

      {/* Alert Notice jika terjadi kendala saat klik hitung */}
      {calcNotice && (
        <div className="error-notice" role="alert">
          <div className="error-notice-content">
            <span className="error-notice-icon" aria-hidden="true">
              &#9888;&#65039;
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

      {/* 4. Aksi Formulir: Hitung & Reset */}
      <div
        style={{
          marginTop: '28px',
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <Button
          variant="primary"
          type="button"
          onClick={handleCalculate}
          id="btn-calculate"
        >
          Hitung Tagihan
        </Button>
        <Button
          variant="secondary"
          type="button"
          onClick={handleReset}
          id="btn-reset"
        >
          Reset Form
        </Button>
      </div>

      {showResetFeedback && (
        <p className="reset-feedback" role="status">
          &#10003; Formulir telah direset ke kondisi awal.
        </p>
      )}

      {/* 5. Hasil Perhitungan Tagihan */}
      {calculationResult && (
        <Card
          className="calc-result-card"
          title="Hasil Perhitungan Tagihan"
          subtitle={`Sesi: ${calculationResult.billName}`}
        >
          <div className="calc-banner" role="status">
            <span aria-hidden="true">&#10003;</span>
            <span>Perhitungan tagihan berhasil dihitung secara transparan!</span>
          </div>

          <div className="calc-grid">
            <div className="calc-stat-card">
              <div className="calc-stat-label">Total Tagihan</div>
              <div className="calc-stat-value">
                {formatRupiah(calculationResult.totalAmount)}
              </div>
            </div>

            <div className="calc-stat-card">
              <div className="calc-stat-label">Jumlah Anggota</div>
              <div className="calc-stat-value">
                {calculationResult.memberCount} Orang
              </div>
            </div>

            <div className="calc-stat-card highlight">
              <div className="calc-stat-label">Tagihan per Orang</div>
              <div className="calc-stat-value">
                {formatRupiah(calculationResult.splitPerPerson)}
              </div>
            </div>
          </div>

          <h3 className="calc-detail-title">Rincian Pembagian per Anggota</h3>
          <p
            style={{
              fontSize: '13px',
              color: '#6b7280',
              marginBottom: '12px',
            }}
          >
            Total tagihan sebesar{' '}
            <strong>{formatRupiah(calculationResult.totalAmount)}</strong> dibagi
            rata kepada{' '}
            <strong>{calculationResult.memberCount} anggota</strong> yang
            terdaftar:
          </p>

          <div className="menu-table-wrapper">
            <table
              className="menu-table"
              aria-label="Tabel rincian pembagian per anggota"
            >
              <thead>
                <tr>
                  <th style={{ width: '40px', textAlign: 'center' }}>No</th>
                  <th>Nama Anggota</th>
                  <th style={{ width: '200px' }}>Besaran yang Dibayar</th>
                  <th style={{ width: '120px', textAlign: 'center' }}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {calculationResult.members.map((member, idx) => (
                  <tr key={member}>
                    <td style={{ textAlign: 'center' }}>{idx + 1}</td>
                    <td>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <span className="member-avatar" aria-hidden="true">
                          {member.charAt(0).toUpperCase()}
                        </span>
                        <strong>{member}</strong>
                      </div>
                    </td>
                    <td className="menu-price">
                      {formatRupiah(calculationResult.splitPerPerson)}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span className="badge-mvp" style={{ color: '#047857' }}>
                        Menunggu Pembayaran
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </main>
  )
}

export default CreateBill
