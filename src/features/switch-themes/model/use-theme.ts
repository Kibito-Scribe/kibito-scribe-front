import { useSyncExternalStore } from 'react'
import { FLAVORS, getTheme, setTheme, subscribe } from './theme'

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme)

  const nextTheme = () => {
    const index = FLAVORS.indexOf(theme)
    setTheme(FLAVORS[(index + 1) % FLAVORS.length])
  }

  return { theme, setTheme, nextTheme }
}