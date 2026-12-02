export const FLAVORS = ['latte', 'frappe', 'macchiato', 'mocha'] as const
export type Flavor = (typeof FLAVORS)[number]

export const FLAVOR_LABELS: Record<Flavor, string> = {
    latte: 'Latte',
    frappe: 'Frappe',
    macchiato: 'Macchiato',
    mocha: 'Mocha',
}

const STORAGE_KEY = 'kibito:theme'
// TODO: no futuro fazer o default flavor seguir tema do navegador (ex: claro -> latte, escuro -> mocha)
// fazer um switch de icon tbm, gerar no gemini o icon do kibito nos temas do catpuccin
const DEFAULT_FLAVOR = 'mocha'
const listeners = new Set<() => void>

export function getTheme(): Flavor {
    const root = document.documentElement
    return FLAVORS.find((flavor) => root.classList.contains(flavor)) ?? DEFAULT_FLAVOR
}

export function setTheme(flavor: Flavor) {
    const root = document.documentElement
    root.classList.remove(...FLAVORS)
    root.classList.add(flavor)
    root.style.colorScheme = flavor === 'latte' ? 'light': 'dark'

    try {
        localStorage.setItem(STORAGE_KEY, flavor)
    } catch {}

    listeners.forEach((notify) => notify())
}

export function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function isFlavor(value: string): value is Flavor {
  return (FLAVORS as readonly string[]).includes(value)
}