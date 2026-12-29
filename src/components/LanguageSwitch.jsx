import { languages, useLanguage } from '../i18n/context.js'

export function LanguageSwitch() {
  const { t, language, setLanguage } = useLanguage()
  return (
    <div role="group" aria-label={t.nav.language} className="flex">
      {languages.map(({ code, short, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={`${short}, ${name}`}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          className="min-h-11 min-w-9 px-1 text-sm font-semibold decoration-2 underline-offset-[6px] hover:underline aria-pressed:underline sm:min-w-11"
        >
          {short}
        </button>
      ))}
    </div>
  )
}
