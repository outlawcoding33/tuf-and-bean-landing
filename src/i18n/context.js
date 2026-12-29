import { createContext, useContext } from 'react'

export const languages = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'hy', short: 'ՀՅ', name: 'Հայերեն' },
  { code: 'ru', short: 'RU', name: 'Русский' },
]

export const LanguageContext = createContext(null)

/** Returns { t, language, setLanguage }, where t is the current dictionary. */
export const useLanguage = () => useContext(LanguageContext)
