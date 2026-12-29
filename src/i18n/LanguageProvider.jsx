import { useEffect } from 'react'
import { useStoredState } from '../hooks/useStoredState.js'
import { LanguageContext } from './context.js'
import en from './en.js'
import hy from './hy.js'
import ru from './ru.js'

const dictionaries = { en, hy, ru }
const isLanguage = (code) => typeof code === 'string' && Object.hasOwn(dictionaries, code)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useStoredState('tuf-language', () => 'en', isLanguage)
  const t = dictionaries[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.title
  }, [language, t])

  return <LanguageContext value={{ t, language, setLanguage }}>{children}</LanguageContext>
}
