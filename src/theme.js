import { useEffect, useState } from 'react'

const KEY = 'sinoval-theme'

// Bawaan: terang. Pilihan pengguna disimpan di browser.
export function getTheme() {
  try {
    const t = localStorage.getItem(KEY)
    if (t === 'dark' || t === 'light') return t
  } catch {
    /* penyimpanan tidak tersedia */
  }
  return 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(getTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      /* abaikan */
    }
  }, [theme])
  return [theme, () => setTheme(theme === 'dark' ? 'light' : 'dark')]
}
