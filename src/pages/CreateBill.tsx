import { useState } from 'react'
import { Link } from 'react-router'
import Button from '../components/Button'
import Card from '../components/Card'
import FormField from '../components/FormField'

function CreateBill() {
  const [billName, setBillName] = useState('')
  const [touched, setTouched] = useState(false)
  const [showMemberNotice, setShowMemberNotice] = useState(false)
  const [showMenuNotice, setShowMenuNotice] = useState(false)
  const [showResetFeedback, setShowResetFeedback] = useState(false)

  const hasError = touched && billName.trim() === ''

  const handleReset = () => {
    setBillName('')
    setTouched(false)
    setShowMemberNotice(false)
    setShowMenuNotice(false)
    setShowResetFeedback(true)
    setTimeout(() => {
      setShowResetFeedback(false)
    }, 3000)
  }

  return (
    <main>
      <Link to="/" className="back-link">
        <span aria-hidden="true">&larr;</span> Kembali ke Beranda
      </Link>

      <h1>Buat Tagihan</h1>
      <p>Lengkapi informasi sesi tagihan, daftar anggota, dan menu pesanan.</p>

      <Card title="Informasi Tagihan">
        <FormField
          id="bill-name"
          label="Nama tagihan"
          placeholder="Contoh: Makan bersama"
          value={billName}
          onChange={(e) => setBillName(e.target.value)}
          onBlur={() => setTouched(true)}
          error={hasError ? 'Nama tagihan wajib diisi.' : undefined}
          helperText={
            !hasError
              ? 'Beri nama untuk mengidentifikasi sesi tagihan ini.'
              : undefined
          }
          required
        />
      </Card>

      <Card
        title="Anggota"
        headerAction={<span className="badge-mvp">Tahap MVP</span>}
      >
        <p>Tambahkan orang yang ikut dalam tagihan.</p>
        <Button
          variant="secondary"
          type="button"
          onClick={() => setShowMemberNotice(true)}
        >
          + Tambah Anggota
        </Button>

        {showMemberNotice && (
          <div className="action-notice" role="status">
            <div className="action-notice-content">
              <span className="action-notice-icon" aria-hidden="true">
                &#128161;
              </span>
              <p>
                <strong>Status Fitur:</strong> Penambahan anggota secara
                interaktif sedang disiapkan untuk iterasi berikutnya. Formulir
                saat ini memvalidasi struktur sesi tagihan.
              </p>
            </div>
            <button
              type="button"
              className="action-notice-close"
              onClick={() => setShowMemberNotice(false)}
              aria-label="Tutup pemberitahuan anggota"
            >
              &times;
            </button>
          </div>
        )}
      </Card>

      <Card
        title="Daftar Menu"
        headerAction={<span className="badge-mvp">Tahap MVP</span>}
      >
        <p>Tambahkan menu, harga, dan orang yang memesannya.</p>
        <Button
          variant="secondary"
          type="button"
          onClick={() => setShowMenuNotice(true)}
        >
          + Tambah Menu
        </Button>

        {showMenuNotice && (
          <div className="action-notice" role="status">
            <div className="action-notice-content">
              <span className="action-notice-icon" aria-hidden="true">
                &#128161;
              </span>
              <p>
                <strong>Status Fitur:</strong> Penambahan menu dan alokasi
                pesanan sedang disiapkan untuk iterasi berikutnya.
              </p>
            </div>
            <button
              type="button"
              className="action-notice-close"
              onClick={() => setShowMenuNotice(false)}
              aria-label="Tutup pemberitahuan menu"
            >
              &times;
            </button>
          </div>
        )}
      </Card>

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
          disabled
          title="Lengkapi anggota dan daftar menu terlebih dahulu"
          aria-describedby="calc-disabled-reason"
        >
          Hitung Tagihan
        </Button>
        <Button variant="secondary" type="button" onClick={handleReset}>
          Reset Form
        </Button>
      </div>

      <p id="calc-disabled-reason" className="form-help-block">
        &#8505;&#65039; Tombol <strong>Hitung Tagihan</strong> dinonaktifkan
        sementara hingga alur pendaftaran anggota dan menu diimplementasikan
        secara lengkap.
      </p>

      {showResetFeedback && (
        <p className="reset-feedback" role="status">
          &#10003; Formulir telah direset ke kondisi awal.
        </p>
      )}
    </main>
  )
}

export default CreateBill
