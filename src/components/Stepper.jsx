import { useLanguage } from '../i18n/context.js'

const button = 'grid size-11 place-items-center text-xl font-bold hover:bg-line disabled:opacity-40'

export function Stepper({ name, quantity, max, onChange }) {
  const { t } = useLanguage()
  return (
    <div className="flex items-center border-2 border-ink">
      <button type="button" className={button} aria-label={`${t.menu.less}: ${name}`} onClick={() => onChange(-1)}>−</button>
      <span className="min-w-7 text-center font-bold tabular-nums" aria-live="polite">{quantity}</span>
      <button type="button" className={button} aria-label={`${t.menu.more}: ${name}`} disabled={quantity >= max} onClick={() => onChange(1)}>+</button>
    </div>
  )
}
