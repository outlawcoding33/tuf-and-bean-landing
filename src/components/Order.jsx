import { useEffect, useRef, useState } from 'react'
import { formatPrice } from '../data/menu.js'
import { useLanguage } from '../i18n/context.js'
import { Stepper } from './Stepper.jsx'

const pickupTimes = [15, 30, 60]

function Receipt({ receipt, onReset }) {
  const { t } = useLanguage()
  const heading = useRef(null)
  useEffect(() => heading.current?.focus(), [])
  return (
    <>
      <h2 ref={heading} tabIndex={-1} className="text-3xl outline-none">{t.order.doneHeading}</h2>
      <p className="mt-3">{t.order.doneText(receipt.minutes, formatPrice(receipt.total))}</p>
      <p className="mt-3 text-base text-muted">{t.order.note}</p>
      <button type="button" onClick={onReset} className="mt-6 min-h-12 w-full border-2 border-accent font-bold text-accent hover:bg-accent hover:text-accent-ink">{t.order.again}</button>
    </>
  )
}

export function Order({ order, receipt, onChange, onPlace, onReset }) {
  const { t } = useLanguage()
  const [minutes, setMinutes] = useState(pickupTimes[0])

  return (
    <aside id="order" className="border-t-8 border-accent bg-surface p-6 lg:sticky lg:top-24">
      {receipt ? (
        <Receipt receipt={receipt} onReset={onReset} />
      ) : (
        <form onSubmit={(event) => { event.preventDefault(); onPlace(minutes) }}>
          <h2 className="text-3xl">{t.order.heading}</h2>
          {order.lines.length === 0 ? (
            <p className="mt-4 text-muted">{t.order.empty}</p>
          ) : (
            <>
              <ul className="mt-4 lg:max-h-[38vh] lg:overflow-y-auto">
                {order.lines.map(({ id, price, quantity }) => {
                  const [name] = t.menu.items[id]
                  return (
                    <li key={id} className="flex items-center justify-between gap-3 border-b border-line py-3">
                      <div className="min-w-0">
                        <p className="leading-tight font-semibold">{name}</p>
                        <p className="mt-1 text-base text-muted tabular-nums">{formatPrice(price * quantity)}</p>
                      </div>
                      <Stepper name={name} quantity={quantity} max={order.max} onChange={(step) => onChange(id, step)} />
                    </li>
                  )
                })}
              </ul>
              <fieldset className="mt-5">
                <legend className="font-semibold">{t.order.pickup}</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {pickupTimes.map((time) => (
                    <label key={time} className="grid min-h-11 cursor-pointer place-items-center border-2 border-line px-1 text-center text-base leading-tight font-semibold has-checked:border-ink has-checked:bg-ink has-checked:text-page has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                      <input type="radio" name="pickup" className="sr-only" checked={minutes === time} onChange={() => setMinutes(time)} />
                      {t.order.minutes(time)}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="mt-5 flex items-baseline justify-between font-serif text-2xl font-extrabold">
                <span>{t.order.total}</span>
                <span className="tabular-nums">{formatPrice(order.total)}</span>
              </p>
              <button type="submit" className="mt-4 min-h-13 w-full bg-accent text-lg font-bold text-accent-ink">{t.order.submit}</button>
            </>
          )}
          <p className="mt-4 text-base leading-snug text-muted">{t.order.note}</p>
        </form>
      )}
    </aside>
  )
}
