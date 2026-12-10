import { useEffect, useState, useRef } from 'react'
import { formatRupiah } from './calculations'

function prefersReducedMotion(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

interface AnimatedRupiahProps {
  value: number
  durationMs?: number
  delayMs?: number
  animateOnMount?: boolean
  startRatio?: number
  className?: string
}

/**
 * Renders a Rupiah nominal with a smooth cubic ease-out number transition
 * when mounting (for Hero simulation preview) or when its value changes
 * (for live bill summary). Always settles on the exact `formatRupiah(value)`.
 */
export function AnimatedRupiah({
  value,
  durationMs = 360,
  delayMs = 0,
  animateOnMount = false,
  startRatio = 0.72,
  className = '',
}: AnimatedRupiahProps) {
  const [displayValue, setDisplayValue] = useState<number>(() => {
    if (!animateOnMount || prefersReducedMotion()) {
      return value
    }
    return Math.round(value * startRatio)
  })
  const [isUpdating, setIsUpdating] = useState(false)
  const previousValueRef = useRef<number>(
    animateOnMount && !prefersReducedMotion()
      ? Math.round(value * startRatio)
      : value,
  )

  useEffect(() => {
    const fromValue = previousValueRef.current
    const toValue = value

    if (fromValue === toValue) {
      return
    }

    let rafId = 0
    let timeoutId: ReturnType<typeof setTimeout> | null = null
    let startTime: number | null = null

    if (prefersReducedMotion()) {
      rafId = window.requestAnimationFrame(() => {
        previousValueRef.current = toValue
        setDisplayValue(toValue)
      })
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId)
      }
    }

    const startAnimation = () => {
      const step = (timestamp: number) => {
        if (startTime === null) {
          startTime = timestamp
          setIsUpdating(true)
        }
        const elapsed = timestamp - startTime
        const progress = Math.min(elapsed / durationMs, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = Math.round(fromValue + (toValue - fromValue) * eased)
        setDisplayValue(current)

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step)
        } else {
          previousValueRef.current = toValue
          setDisplayValue(toValue)
          setIsUpdating(false)
        }
      }
      rafId = window.requestAnimationFrame(step)
    }

    if (delayMs > 0) {
      timeoutId = setTimeout(startAnimation, delayMs)
    } else {
      startAnimation()
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      if (rafId) window.cancelAnimationFrame(rafId)
      previousValueRef.current = toValue
    }
  }, [value, durationMs, delayMs])

  const classes = [
    'animated-rupiah',
    isUpdating ? 'is-updating' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} aria-label={formatRupiah(value)}>
      {formatRupiah(displayValue)}
    </span>
  )
}
