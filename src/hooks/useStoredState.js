import { useEffect, useState } from 'react'

/** useState that remembers its value in localStorage. Invalid saved values are ignored. */
export function useStoredState(key, getInitial, isValid) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      if (isValid(saved)) return saved
    } catch {
      // Storage is blocked or holds bad data: use the initial value.
    }
    return getInitial()
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // The page still works, it only forgets the choice.
    }
  }, [key, value])

  return [value, setValue]
}
