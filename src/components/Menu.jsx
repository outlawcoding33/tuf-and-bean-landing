import { useState } from 'react'
import { categories, formatPrice, menu } from '../data/menu.js'
import { useLanguage } from '../i18n/context.js'
import { ItemArt } from './ItemArt.jsx'
import { Stepper } from './Stepper.jsx'

export function Menu({ lines, max, onChange }) {
  const { t } = useLanguage()
  const [category, setCategory] = useState('all')
  const items = menu.filter((item) => category === 'all' || item.category === category)
  const quantityOf = (id) => lines.find((line) => line.id === id)?.quantity ?? 0

  return (
    <div>
      <h2 id="menu-heading" className="text-[clamp(2.1rem,4.4vw,3.4rem)]">{t.menu.heading}</h2>
      <p className="mt-3 text-muted">{t.menu.text}</p>

      <div role="group" aria-label={t.menu.filter} className="mt-7 flex flex-wrap gap-2">
        {categories.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={category === id}
            onClick={() => setCategory(id)}
            className="min-h-11 border-2 border-ink px-4 font-semibold hover:bg-line aria-pressed:bg-ink aria-pressed:text-page"
          >
            {t.menu.categories[id]}
          </button>
        ))}
      </div>

      <ul className="mt-6">
        {items.map(({ id, price, vessel, layers }) => {
          const [name, description] = t.menu.items[id]
          const quantity = quantityOf(id)
          return (
            <li key={id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line py-4 sm:flex-nowrap sm:gap-x-5">
              <ItemArt vessel={vessel} layers={layers} />
              <div className="min-w-0 flex-1 basis-40">
                <h3 className="text-xl [font-stretch:85%] sm:text-2xl">{name}</h3>
                <p className="mt-1 text-base leading-snug text-muted">{description}</p>
              </div>
              <div className="ml-auto flex items-center gap-4">
                <span className="font-bold whitespace-nowrap tabular-nums">{formatPrice(price)}</span>
                <div className="flex min-w-32 justify-end">
                  {quantity > 0 ? (
                    <Stepper name={name} quantity={quantity} max={max} onChange={(step) => onChange(id, step)} />
                  ) : (
                    <button type="button" onClick={() => onChange(id, 1)} aria-label={`${t.menu.add}: ${name}`} className="min-h-12 w-full border-2 border-accent px-3 font-bold text-accent transition-colors hover:bg-accent hover:text-accent-ink">
                      {t.menu.add}
                    </button>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
