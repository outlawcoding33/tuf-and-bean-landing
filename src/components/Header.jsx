import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/context.js'
import { LanguageSwitch } from './LanguageSwitch.jsx'
import { Logo } from './Logo.jsx'
import { ThemeToggle } from './ThemeToggle.jsx'

const sections = ['menu', 'story', 'visit']

export function Header() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  const links = sections.map((id) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center font-semibold decoration-2 underline-offset-[6px] hover:underline">
      {t.nav[id]}
    </a>
  ))

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--joint)] bg-[var(--stone-3)]">
      <div className="wrap flex h-16 items-center justify-between gap-2">
        <a href="#main" className="text-ink"><Logo /></a>
        <nav aria-label={t.nav.label} className="hidden gap-8 lg:flex">{links}</nav>
        <div className="flex items-center">
          <LanguageSwitch />
          <ThemeToggle />
          <button
            ref={toggle}
            type="button"
            className="-mr-2 grid size-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.open}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 7h18M3 12h18M3 17h18'} />
            </svg>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" hidden={!open} aria-label={t.nav.label} className="border-t border-[var(--joint)] lg:hidden">
        <div className="wrap flex flex-col py-3 text-lg">{links}</div>
      </nav>
    </header>
  )
}
