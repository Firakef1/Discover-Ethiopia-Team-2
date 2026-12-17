import { useState } from 'react'

// TODO (Student 1): make dark mode work.
//  1. Read the saved theme from localStorage (key: 'discover-ethiopia:theme').
//     If nothing is saved, fall back to the system preference:
//     window.matchMedia('(prefers-color-scheme: dark)').matches
//  2. Whenever `theme` changes (useEffect), add or remove the `dark` class on
//     document.documentElement and save the theme to localStorage.
export function useTheme() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}
