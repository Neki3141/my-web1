import { useEffect, useState } from 'react'
import './ThemeToggle.css'

type Theme = 'light' | 'dark'

// Runs once, on first render: use the saved choice, else follow the system setting.
function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // localStorage can be blocked (private mode); fall through to the system setting
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function ThemeToggle() {
  // 1. State: the current theme. Changing it re-renders this component.
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  // 2. Effect: after every render where `theme` changed, sync it to the page and save it.
  useEffect(() => {
    document.documentElement.dataset.theme = theme // <html data-theme="dark">
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // not saved; the toggle still works for this visit
    }
  }, [theme])

  const next: Theme = theme === 'light' ? 'dark' : 'light'

  // 3. Event: clicking sets the new state, which triggers steps 1 and 2 again.
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
    >
      {theme === 'light' ? '☾' : '☀'}
    </button>
  )
}
