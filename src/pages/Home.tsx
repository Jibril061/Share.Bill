import { Link, useSearchParams } from 'react-router'
import Card from '../components/Card'
import { formatRupiah } from '../utils/calculations'

function Home() {
  const [searchParams] = useSearchParams()
  const vParam = searchParams.get('v')?.toLowerCase()
  const createBillHref =
    vParam === 'a'
      ? '/create-bill?v=a'
      : vParam === 'b'
        ? '/create-bill?v=b'
        : '/create-bill'

  return (
    <main id="main-content" className="home-page">
      <section className="hero-banner" aria-labelledby="hero-heading">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-heading" className="hero-title">
              Bagi Tagihan Makan Bersama Sesuai{' '}
              <span className="hero-highlight">Pesanan Masing-Masing.</span>
            </h1>

            <p className="hero-description">
              Catat anggota, alokasikan menu individu maupun patungan, tambahkan
              pajak atau diskon proporsional, lalu salin rincian pembayaran ke
              grup pesan tanpa perlu membuat akun.
            </p>

            <div className="hero-cta-group">
              <Link to={createBillHref} className="btn btn-primary btn-lg">
                <span>Buat Tagihan Sekarang</span>
                <svg
                  className="btn-icon-arrow"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <a href="#cara-kerja" className="btn btn-hero-secondary btn-lg">
                Lihat Cara Kerja
              </a>
            </div>

            <div className="hero-trust-strip" aria-label="Keunggulan utama">
              <div className="trust-item">
                <span className="trust-check" aria-hidden="true">
                  ✓
                </span>
                <span>Tanpa Registrasi atau Login</span>
              </div>
              <div className="trust-item">
                <span className="trust-check" aria-hidden="true">
                  ✓
                </span>
                <span>Dukung Menu Bersama</span>
              </div>
              <div className="trust-item">
                <span className="trust-check" aria-hidden="true">
                  ✓
                </span>
                <span>Pajak &amp; Diskon Proporsional</span>
              </div>
            </div>
          </div>

          <div
            className="hero-preview-wrap"
            aria-label="Contoh pratinjau pembagian tagihan"
          >
            <div className="receipt-preview-card">
              <div className="receipt-preview-header">
                <div>
                  <span className="receipt-preview-eyebrow">
                    Contoh Rincian Transparan
                  </span>
                  <h2 className="receipt-preview-title">
                    Makan Malam Kelompok
                  </h2>
                </div>
                <span className="receipt-verified-badge">Selisih Rp0</span>
              </div>

              <div className="receipt-preview-list">
                <div className="receipt-person-row">
                  <div className="receipt-person-info">
                    <span className="receipt-avatar avatar-brand">A</span>
                    <div>
                      <div className="receipt-person-name">Andi</div>
                      <div className="receipt-person-items">
                        Ayam Bakar + 1/3 Es Teh Pitcher + PB1 10%
                      </div>
                    </div>
                  </div>
                  <div className="receipt-person-amount tabular-nums">
                    {formatRupiah(36300)}
                  </div>
                </div>

                <div className="receipt-person-row">
                  <div className="receipt-person-info">
                    <span className="receipt-avatar avatar-navy">B</span>
                    <div>
                      <div className="receipt-person-name">Budi</div>
                      <div className="receipt-person-items">
                        Nasi Goreng + 1/3 Es Teh Pitcher + PB1 10%
                      </div>
                    </div>
                  </div>
                  <div className="receipt-person-amount tabular-nums">
                    {formatRupiah(30800)}
                  </div>
                </div>

                <div className="receipt-person-row">
                  <div className="receipt-person-info">
                    <span className="receipt-avatar avatar-emerald">C</span>
                    <div>
                      <div className="receipt-person-name">Citra</div>
                      <div className="receipt-person-items">
                        Mie Goreng + 1/3 Es Teh Pitcher + PB1 10%
                      </div>
                    </div>
                  </div>
                  <div className="receipt-person-amount tabular-nums">
                    {formatRupiah(27500)}
                  </div>
                </div>
              </div>

              <div className="receipt-preview-footer">
                <div className="receipt-total-row">
                  <span>Total Struk (Subtotal Rp 86.000 + PB1 10%)</span>
                  <strong className="tabular-nums">
                    {formatRupiah(94600)}
                  </strong>
                </div>
                <div className="receipt-preview-note">
                  Setiap orang membayar menu yang dipesan ditambah porsi pajak
                  proporsionalnya.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Card
        id="cara-kerja"
        stepBadge="Alur Penggunaan"
        title="Cara Kerja Share.Bill dalam 4 Langkah"
        subtitle="Struktur langkah yang sama dengan kalkulator agar Anda langsung terbiasa saat mencatat struk."
        headerAction={
          <Link to={createBillHref} className="btn btn-outline btn-sm">
            Buka Kalkulator
          </Link>
        }
      >
        <div className="steps-grid-4">
          <div className="step-card">
            <div className="step-card-top">
              <span className="step-number" aria-hidden="true">
                01
              </span>
              <span className="step-tag">Sesi &amp; Anggota</span>
            </div>
            <h3 className="step-title">Buat Sesi &amp; Daftar Teman</h3>
            <p className="step-desc">
              Beri nama acara makan bersama dan tambahkan nama teman yang ikut
              tanpa meminta mereka membuat akun.
            </p>
          </div>

          <div className="step-card">
            <div className="step-card-top">
              <span className="step-number" aria-hidden="true">
                02
              </span>
              <span className="step-tag">Alokasi Menu</span>
            </div>
            <h3 className="step-title">Catat Menu &amp; Pemesan</h3>
            <p className="step-desc">
              Masukkan nama menu beserta harga, lalu pilih apakah menu dipesan
              sendiri atau dibagi bersama beberapa orang.
            </p>
          </div>

          <div className="step-card">
            <div className="step-card-top">
              <span className="step-number" aria-hidden="true">
                03
              </span>
              <span className="step-tag">Proporsional</span>
            </div>
            <h3 className="step-title">Atur Pajak, Layanan &amp; Diskon</h3>
            <p className="step-desc">
              Tambahkan pajak restoran (PB1), biaya layanan, atau diskon. Sistem
              membaginya secara proporsional hingga selisih Rp0.
            </p>
          </div>

          <div className="step-card">
            <div className="step-card-top">
              <span className="step-number" aria-hidden="true">
                04
              </span>
              <span className="step-tag">Siap Bagikan</span>
            </div>
            <h3 className="step-title">Periksa &amp; Salin ke Grup</h3>
            <p className="step-desc">
              Lihat rincian per orang lengkap dengan daftar itemnya, lalu salin
              satu klik untuk ditempel ke WhatsApp atau LINE.
            </p>
          </div>
        </div>
      </Card>

      <div className="feature-highlights-grid">
        <div className="feature-highlight-card">
          <div className="feature-icon-box" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div>
            <h3 className="feature-highlight-title">
              Konsumsi Riil maupun Menu Bersama
            </h3>
            <p className="feature-highlight-desc">
              Teman yang hanya memesan minum tidak perlu menanggung hidangan
              utama orang lain. Menu bersama seperti camilan atau pitcher dibagi
              rata khusus kepada pemesannya.
            </p>
          </div>
        </div>

        <div className="feature-highlight-card">
          <div className="feature-icon-box" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div>
            <h3 className="feature-highlight-title">
              Privasi Penuh &amp; Tersimpan di Peramban
            </h3>
            <p className="feature-highlight-desc">
              Share.Bill tidak meminta email, nomor telepon, atau kata sandi.
              Draft sesi disimpan sementara di peramban Anda agar tidak hilang
              saat halaman di-refresh.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Home
