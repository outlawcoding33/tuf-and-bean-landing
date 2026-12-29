import { useLanguage } from '../i18n/context.js'
import { Logo } from './Logo.jsx'

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="on-dark bg-basalt pt-10 pb-24 text-basalt-ink lg:pb-10">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <Logo />
        <p className="text-base">
          <strong>{t.footer.concept}</strong> <span className="text-basalt-muted">{t.footer.note}</span>
        </p>
        <a href="#main" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{t.footer.top}</a>
      </div>
    </footer>
  )
}
