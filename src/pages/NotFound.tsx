import { Link } from 'react-router'
import Card from '../components/Card'

function NotFound() {
  return (
    <main id="main-content" className="not-found-page">
      <Card className="not-found-card">
        <div className="not-found-inner">
          <div className="not-found-logo-wrap">
            <span className="logo-viewport logo-viewport-md">
              <img
                src="/logo/sharebill-logo.png"
                alt="Share.Bill"
                width={198}
                height={99}
                className="official-logo-img"
              />
            </span>
          </div>
          <span className="not-found-badge">ERROR 404</span>
          <h1 className="not-found-title">Halaman Tidak Ditemukan</h1>
          <p className="not-found-desc">
            Maaf, alamat halaman yang Anda tuju tidak tersedia atau telah
            dipindahkan. Silakan kembali ke Beranda atau langsung mulai membuat
            sesi tagihan baru.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary btn-md">
              Kembali ke Beranda
            </Link>
            <Link to="/create-bill" className="btn btn-secondary btn-md">
              Buat Tagihan Baru
            </Link>
          </div>
        </div>
      </Card>
    </main>
  )
}

export default NotFound
