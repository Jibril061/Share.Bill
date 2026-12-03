import { useEffect, useState, useCallback, useRef } from 'react'

export type IntroStage =
  | 'pre'
  | 'reveal'
  | 'settle'
  | 'transition'
  | 'exit'
  | 'done'

const INTRO_SESSION_KEY = 'sharebill_intro_seen_v1'

interface OpeningIntroProps {
  onStageChange?: (stage: IntroStage) => void
  onComplete: () => void
}

export function OpeningIntro({ onStageChange, onComplete }: OpeningIntroProps) {
  const onStageChangeRef = useRef(onStageChange)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onStageChangeRef.current = onStageChange
    onCompleteRef.current = onComplete
  }, [onStageChange, onComplete])

  const [stage, setStage] = useState<IntroStage>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const lockedStage = params.get('intro_stage') as IntroStage | null
      if (
        lockedStage === 'pre' ||
        lockedStage === 'reveal' ||
        lockedStage === 'settle' ||
        lockedStage === 'transition' ||
        lockedStage === 'exit'
      ) {
        return lockedStage
      }
    }
    return 'pre'
  })

  const finishIntro = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1')
      } catch {
        // Ignore storage errors
      }
    }
    setStage('done')
    onStageChangeRef.current?.('done')
    onCompleteRef.current()
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1')
      } catch {
        // Ignore storage errors
      }

      const params = new URLSearchParams(window.location.search)
      const lockedStage = params.get('intro_stage') as IntroStage | null
      if (
        lockedStage === 'pre' ||
        lockedStage === 'reveal' ||
        lockedStage === 'settle' ||
        lockedStage === 'transition' ||
        lockedStage === 'exit'
      ) {
        onStageChangeRef.current?.(lockedStage)
        return
      }
    }

    // Total intro duration ~1.75s:
    // 0–60ms: 'pre' (Deep Navy canvas & subtle center focal point)
    // 60–680ms: 'reveal' (Connected Pill unfolds horizontally from center)
    // 680–1120ms: 'settle' (Logo locks together + subtle Electric Blue accent)
    // 1120–1750ms: 'exit' (Logo scales gently & curtain transitions to Home)
    const tReveal = window.setTimeout(() => {
      setStage('reveal')
      onStageChangeRef.current?.('reveal')
    }, 60)

    const tSettle = window.setTimeout(() => {
      setStage('settle')
      onStageChangeRef.current?.('settle')
    }, 680)

    const tExit = window.setTimeout(() => {
      setStage('exit')
      onStageChangeRef.current?.('exit')
    }, 1120)

    const tDone = window.setTimeout(() => {
      finishIntro()
    }, 1750)

    return () => {
      window.clearTimeout(tReveal)
      window.clearTimeout(tSettle)
      window.clearTimeout(tExit)
      window.clearTimeout(tDone)
    }
  }, [finishIntro])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [finishIntro])

  if (stage === 'done') return null

  return (
    <div
      className={`opening-intro-overlay is-stage-${stage}`}
      role="region"
      aria-label="Pembukaan Share.Bill"
    >
      {/* Subtle Ambient Electric Blue Accent Backdrop */}
      <div className="opening-intro-ambient" aria-hidden="true" />

      <div className="opening-intro-center">
        {/* Connected Pill Official Logo Stage */}
        <div className="opening-logo-stage" aria-hidden="true">
          {/* Subtle Center Connection Seam & Electric Blue Accent Pulse */}
          <span className="opening-seam-glow" />
          <span className="opening-blue-sheen" />

          {/* Left Connected Pill Half ("Share") using Official White Logo */}
          <div className="opening-logo-half opening-logo-left">
            <img
              src="/logo/Share.Bill Connected Pill Logo.png"
              alt=""
              className="opening-official-logo-img"
            />
          </div>

          {/* Right Connected Pill Half (".Bill") using Official White Logo */}
          <div className="opening-logo-half opening-logo-right">
            <img
              src="/logo/Share.Bill Connected Pill Logo.png"
              alt=""
              className="opening-official-logo-img"
            />
          </div>

          {/* Unified Settled Official White Logo Layer */}
          <div className="opening-logo-unified">
            <img
              src="/logo/Share.Bill Connected Pill Logo.png"
              alt="Share.Bill"
              className="opening-official-logo-img"
            />
          </div>
        </div>

        {/* Subtle Brand Tagline & Progress Line */}
        <div className="opening-tagline-wrap" aria-hidden="true">
          <span className="opening-tagline-dot" />
          <span className="opening-tagline-text">
            Bagi Tagihan Sesuai Pesanan • Selisih Rp0
          </span>
        </div>

        <div className="opening-progress-track" aria-hidden="true">
          <div className="opening-progress-bar" />
        </div>
      </div>

      {/* Accessible Skip Intro Action */}
      <button
        type="button"
        className="opening-skip-btn"
        onClick={finishIntro}
        aria-label="Lewati animasi pembuka dan langsung masuk ke aplikasi"
      >
        Lewati Intro &rarr;
      </button>
    </div>
  )
}

export default OpeningIntro
