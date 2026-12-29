import { useEffect } from 'react'
import { useStoredState } from '../hooks/useStoredState.js'
import { useLanguage } from '../i18n/context.js'

const isTheme = (value) => value === 'dark' || value === 'light'
const currentTheme = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

export function ThemeToggle() {
  const { t } = useLanguage()
  const [theme, setTheme] = useStoredState('tuf-theme', currentTheme, isTheme)
  const dark = theme === 'dark'

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.querySelector('meta[name="theme-color"]').content = dark ? '#46302b' : '#e3a78f'
  }, [dark])

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? t.theme.toLight : t.theme.toDark}
      className="grid size-11 place-items-center"
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {dark ? (
          <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19" /></>
        ) : (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  )
}
