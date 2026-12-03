import { Link, NavLink, useSearchParams } from 'react-router'

function Header() {
  const [searchParams] = useSearchParams()
  const vParam = searchParams.get('v')?.toLowerCase()

  const homeHref =
    vParam === 'a' ? '/?v=a' : vParam === 'b' ? '/?v=b' : '/'
  const createBillHref =
    vParam === 'a'
      ? '/create-bill?v=a'
      : vParam === 'b'
        ? '/create-bill?v=b'
        : '/create-bill'

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to={homeHref} className="brand" aria-label="Share.Bill Beranda">
          <span className="logo-viewport logo-viewport-nav">
            <img
              src="/logo/sharebill-logo.png"
              alt="Share.Bill"
              className="official-logo-img"
            />
          </span>
          <span className="brand-badge">Tanpa Akun</span>
        </Link>

        <nav aria-label="Navigasi utama" className="site-nav">
          <NavLink
            to={homeHref}
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Beranda
          </NavLink>

          <NavLink
            to={createBillHref}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Buat Tagihan
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
