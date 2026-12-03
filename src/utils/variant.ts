export type AppVariant = 'A' | 'B'

/**
 * Mendapatkan varian aktif aplikasi (Varian A = baseline eksperimen, Varian B = pengalaman utama modern).
 * Prioritas pembacaan:
 * 1. Query parameter URL '?v=b' atau '?v=a' (langsung menyinkronkan ke sessionStorage)
 * 2. Nilai tersimpan di sessionStorage ('sharebill_variant')
 * 3. Default fallback: 'B' (Pengalaman utama bagi pengguna normal tanpa parameter URL)
 */
export function getActiveVariant(searchParams?: URLSearchParams): AppVariant {
  if (typeof window === 'undefined') return 'B'

  const urlParam = searchParams?.get('v')?.toLowerCase()
  if (urlParam === 'b') {
    try {
      sessionStorage.setItem('sharebill_variant', 'b')
    } catch {
      // ignore storage errors
    }
    return 'B'
  }
  if (urlParam === 'a') {
    try {
      sessionStorage.setItem('sharebill_variant', 'a')
    } catch {
      // ignore storage errors
    }
    return 'A'
  }

  try {
    const saved = sessionStorage.getItem('sharebill_variant')
    if (saved === 'a') return 'A'
    if (saved === 'b') return 'B'
  } catch {
    // ignore storage errors
  }

  return 'B'
}

/**
 * Mengatur varian aplikasi secara programmatic di lingkungan peramban.
 */
export function setStoredVariant(variant: AppVariant): void {
  if (typeof window === 'undefined') return
  try {
    sessionStorage.setItem('sharebill_variant', variant.toLowerCase())
  } catch {
    // ignore storage errors
  }
}
