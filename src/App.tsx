import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import Header from './components/Header'
import Footer from './components/Footer'
import OpeningIntro, { type IntroStage } from './components/OpeningIntro'
import Home from './pages/Home'
import CreateBill from './pages/CreateBill'
import NotFound from './pages/NotFound'
import './App.css'

const INTRO_SESSION_KEY = 'sharebill_intro_seen_v1'

function checkShouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false

  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return false
  }

  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('intro') === '1' || params.has('intro_stage')) {
      return true
    }
    if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1') {
      return false
    }
  } catch {
    // Ignore storage access errors
  }

  return true
}

function AppLayout() {
  const location = useLocation()
  const [showIntro, setShowIntro] = useState<boolean>(() =>
    checkShouldPlayIntro(),
  )
  const [introStage, setIntroStage] = useState<IntroStage>(() =>
    showIntro ? 'pre' : 'done',
  )

  useEffect(() => {
    if (typeof window === 'undefined') return

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('.scroll-reveal'),
    )
    if (elements.length === 0) return

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        root: null,
        rootMargin: '0px 0px -24px 0px',
        threshold: 0.08,
      },
    )

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.classList.add('is-revealed')
      } else {
        observer.observe(el)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [location.pathname])

  const isHoldingForIntro =
    showIntro &&
    (introStage === 'pre' ||
      introStage === 'reveal' ||
      introStage === 'settle')

  const shellClasses = [
    'app-shell',
    isHoldingForIntro ? 'is-intro-holding' : 'is-intro-entered',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={shellClasses}>
      {showIntro && (
        <OpeningIntro
          onStageChange={setIntroStage}
          onComplete={() => {
            setIntroStage('done')
            setShowIntro(false)
          }}
        />
      )}
      <Header />
      <div className="app-content">
        <div key={location.pathname} className="page-transition-stage">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/create-bill" element={<CreateBill />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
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
