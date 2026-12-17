import { useTheme } from '../hooks/useTheme'

// TODO (Student 1): replace the text with a sun/moon icon (lucide-react is installed: `Sun`, `Moon`).
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button type="button" onClick={toggleTheme} aria-label="Toggle dark mode">
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
