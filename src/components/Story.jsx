import { useLanguage } from '../i18n/context.js'

// Taller stone, darker roast.
const slabs = [
  'bg-[#ecbfab] text-[#2a1d1b] md:min-h-64',
  'bg-[#e79a5a] text-[#2a1d1b] md:min-h-80',
  'bg-[#4a3632] text-[#fbe9e0] md:min-h-96',
]

export function Story() {
  const { t } = useLanguage()
  return (
    <section id="story" aria-labelledby="story-heading" className="on-dark bg-basalt pt-16 text-basalt-ink lg:pt-24">
      <div className="wrap">
        <div className="grid gap-5 md:grid-cols-2 md:gap-12">
          <h2 id="story-heading" className="text-[clamp(2.1rem,4.4vw,3.4rem)]">{t.story.heading}</h2>
          <p className="max-w-[56ch] text-lg text-basalt-muted">{t.story.text}</p>
        </div>
        <ul className="mt-12 grid items-end gap-1 md:grid-cols-3">
          {t.story.roasts.map(([name, roast, note], i) => (
            <li key={slabs[i]} className={`flex flex-col justify-between gap-8 p-6 lg:p-8 ${slabs[i]}`}>
              <h3 className="text-[clamp(2.2rem,4vw,3.4rem)] [overflow-wrap:anywhere]">{name}</h3>
              <div>
                <p className="text-lg font-bold">{roast}</p>
                <p className="mt-1">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
