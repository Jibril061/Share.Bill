import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import CreateBill from './pages/CreateBill'
import NotFound from './pages/NotFound'
import './App.css'

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Share.Bill: Kalkulator Pembagian Tagihan Transparan',
  '/create-bill': 'Buat Tagihan | Share.Bill',
}

function AppLayout() {
  const location = useLocation()

  useEffect(() => {
    document.title =
      ROUTE_TITLES[location.pathname] ?? 'Halaman Tidak Ditemukan | Share.Bill'
  }, [location.pathname])

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>
      <Header />
      <div className="app-content">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/create-bill" element={<CreateBill />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
