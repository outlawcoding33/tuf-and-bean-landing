import { useLanguage } from '../i18n/context.js'

// Row of the opening-hours table for today in Yerevan: weekdays, Saturday, Sunday.
function todayRow() {
  const day = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Asia/Yerevan' }).format(new Date())
  return day === 'Sat' ? 1 : day === 'Sun' ? 2 : 0
}

export function Visit() {
  const { t } = useLanguage()
  const today = todayRow()
  return (
    <section id="visit" aria-labelledby="visit-heading" className="wrap grid gap-12 py-16 md:grid-cols-2 lg:gap-16 lg:py-24">
      <div>
        <h2 id="visit-heading" className="text-[clamp(2.1rem,4.4vw,3.4rem)]">{t.visit.heading}</h2>
        <p className="mt-5 max-w-[42ch] text-lg text-muted">{t.visit.text}</p>
        <h3 className="mt-9 text-2xl">{t.visit.addressLabel}</h3>
        <address className="mt-2 text-xl font-semibold not-italic">{t.visit.address}</address>
        <p className="text-base text-muted">{t.visit.fictional}</p>
      </div>
      <div>
        <h3 className="text-2xl">{t.visit.hoursLabel}</h3>
        <dl className="mt-4 border-t-2 border-ink">
          {t.visit.hours.map(([days, time], i) => (
            <div key={days} className={`flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line py-4 text-lg ${i === today ? 'font-bold' : ''}`}>
              <dt>{days}{i === today && <span className="text-accent"> · {t.visit.today}</span>}</dt>
              <dd className="tabular-nums">{time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
