import { Check, ChevronRight, Palette } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import { menuContentClass, menuItemClass } from '@/shared/ui/menu'
import { FLAVORS, FLAVOR_LABELS, isFlavor } from '../model/theme'
import { useTheme } from '../model/use-theme'

export function ThemeSubmenu() {
  const { theme, setTheme } = useTheme()

  return (
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger className={menuItemClass}>
        <Palette size={16} />
        Tema
        <span className="ml-auto text-xs text-ctp-overlay1">
          {FLAVOR_LABELS[theme]}
        </span>
        <ChevronRight size={14} className="text-ctp-overlay1" />
      </DropdownMenu.SubTrigger>

      <DropdownMenu.Portal>
        <DropdownMenu.SubContent sideOffset={8} className={menuContentClass}>
          <DropdownMenu.RadioGroup
            value={theme}
            onValueChange={(value) => isFlavor(value) && setTheme(value)}
          >
            {FLAVORS.map((flavor) => (
              <DropdownMenu.RadioItem
                key={flavor}
                value={flavor}
                onSelect={(event) => event.preventDefault()}
                className={menuItemClass}
              >
                <span
                  className={`${flavor} grid size-5 place-items-center rounded-full bg-ctp-base ring-1 ring-ctp-surface2`}
                >
                  <span className="size-2 rounded-full bg-ctp-mauve" />
                </span>
                {FLAVOR_LABELS[flavor]}
                <DropdownMenu.ItemIndicator className="ml-auto">
                  <Check size={14} className="text-ctp-mauve" />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.SubContent>
      </DropdownMenu.Portal>
    </DropdownMenu.Sub>
  )
}
