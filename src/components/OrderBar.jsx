import { useEffect, useState } from 'react'
import { formatPrice } from '../data/menu.js'
import { useLanguage } from '../i18n/context.js'

/** Small-screen shortcut to the order. It hides while the order itself is on screen. */
export function OrderBar({ count, total }) {
  const { t } = useLanguage()
  const [orderVisible, setOrderVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOrderVisible(entry.isIntersecting))
    observer.observe(document.getElementById('order'))
    return () => observer.disconnect()
  }, [])

  if (count === 0 || orderVisible) return null
  return (
    <a href="#order" className="fixed inset-x-0 bottom-0 z-30 flex min-h-14 items-center justify-between gap-4 bg-accent px-5 text-lg font-bold text-accent-ink lg:hidden">
      <span>{t.order.bar} ({count})</span>
      <span className="tabular-nums">{formatPrice(total)}</span>
    </a>
  )
}
