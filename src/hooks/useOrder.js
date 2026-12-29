import { useState } from 'react'
import { menu } from '../data/menu.js'

const MAX_PER_ITEM = 20

/** Pre-order state: { itemId: quantity } plus everything derived from it. */
export function useOrder() {
  const [quantities, setQuantities] = useState({})

  const change = (id, step) =>
    setQuantities((current) => {
      const next = Math.min(MAX_PER_ITEM, Math.max(0, (current[id] ?? 0) + step))
      const { [id]: _removed, ...rest } = current
      return next === 0 ? rest : { ...current, [id]: next }
    })

  const lines = menu
    .filter((item) => quantities[item.id])
    .map((item) => ({ ...item, quantity: quantities[item.id] }))

  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + line.quantity * line.price, 0),
    max: MAX_PER_ITEM,
    change,
    clear: () => setQuantities({}),
  }
}
