import { Link, useSearchParams } from 'react-router'

function Footer() {
  const [searchParams] = useSearchParams()
  const vParam = searchParams.get('v')?.toLowerCase()
  const homeHref = vParam === 'a' ? '/?v=a' : vParam === 'b' ? '/?v=b' : '/'
  const createBillHref =
    vParam === 'a'
      ? '/create-bill?v=a'
      : vParam === 'b'
        ? '/create-bill?v=b'
        : '/create-bill'

  return (
    <footer className="site-footer">
      <div className="footer-container scroll-reveal">
        <div className="footer-brand-col">
          <div className="footer-brand-row">
            <Link
              to={homeHref}
              className="footer-logo-dark-link"
              aria-label="Share.Bill Beranda"
            >
              <img
                src="/logo/Share.Bill Connected Pill Logo.png"
                alt="Share.Bill"
                className="official-logo-white-img logo-white-footer"
              />
            </Link>
            <span className="footer-pill">100% Di Peramban • Tanpa Login</span>
          </div>
          <p className="footer-desc">
            Kalkulator pembagian tagihan makan bersama dan kegiatan kelompok
            berdasarkan konsumsi riil individu secara transparan, cepat, dan
            akurat hingga selisih Rp0.
          </p>
        </div>

        <div className="footer-links-col">
          <div className="footer-nav-group">
            <span className="footer-nav-title">Navigasi Cepat</span>
            <Link to={homeHref} className="footer-link">
              Beranda
            </Link>
            <Link to={createBillHref} className="footer-link">
              Buat Tagihan Baru
            </Link>
          </div>

          <div className="footer-nav-group">
            <span className="footer-nav-title">Identitas Proyek</span>
            <span className="footer-meta">Kelompok QWERTY • AP1</span>
            <span className="footer-meta">React + TypeScript + Vite</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner scroll-reveal">
          <span>
            &copy; {new Date().getFullYear()} Share.Bill — Kelompok QWERTY.
            Seluruh perhitungan diproses lokal di perangkat Anda.
          </span>
          <span className="footer-status-dot">
            <span className="dot-online" aria-hidden="true" /> Siap Digunakan
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
