import { LogOut, Settings } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import { menuContentClass, menuItemClass } from '@/shared/ui/menu'
import { ThemeSubmenu } from '@/features/switch-themes'

export function ProfileMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition outline-none hover:bg-ctp-surface0 focus-visible:ring-2 focus-visible:ring-ctp-mauve data-[state=open]:bg-ctp-surface0">
        <div className="grid size-8 shrink-0 place-items-center rounded-full bg-ctp-surface1 text-sm font-medium">
          L
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">Lucas</p>
          <p className="truncate text-xs text-ctp-overlay1">lucas@kibito.dev</p>
        </div>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="top"
          align="start"
          sideOffset={8}
          className={`${menuContentClass} w-(--radix-dropdown-menu-trigger-width)`}
        >
          <ThemeSubmenu />

          <DropdownMenu.Item disabled className={menuItemClass}>
            <Settings size={16} />
            Configurações
          </DropdownMenu.Item>

          <DropdownMenu.Separator className="my-1 h-px bg-ctp-surface0" />

          <DropdownMenu.Item disabled className={menuItemClass}>
            <LogOut size={16} />
            Sair
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}