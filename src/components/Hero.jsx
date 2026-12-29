import { useLanguage } from '../i18n/context.js'
import { ArchWindow } from './ArchWindow.jsx'
import { StoneWall } from './StoneWall.jsx'

export function Hero() {
  const { t } = useLanguage()
  return (
    <section className="relative overflow-hidden border-b-8 border-basalt">
      <StoneWall />
      <div className="wrap relative grid items-end gap-10 pt-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:pt-14 lg:gap-16">
        <div className="self-center md:pb-14">
          <h1 className="text-[clamp(2.7rem,6.4vw,5.4rem)] [overflow-wrap:break-word]">{t.hero.heading}</h1>
          <p className="mt-6 max-w-[34ch] text-xl font-medium">{t.hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#menu" className="inline-flex min-h-13 items-center bg-accent px-7 text-lg font-bold text-accent-ink transition-transform hover:-translate-y-0.5">
              {t.hero.button}
            </a>
            <a href="#visit" className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-[6px]">{t.hero.second}</a>
          </div>
        </div>
        <ArchWindow label={t.hero.art} />
      </div>
    </section>
  )
}
