import { Logo } from '@/shared/ui/logo'
import { MessageSquare, Plus } from 'lucide-react'

const conversations = ['Apostila: Aula 03 - Funções', 'Resumo do módulo 2', 'Roteiro de stories']

export function ChatSidebar() {
  return (
    <aside className="hidden w-72 shrink-0 flex-col border-r border-ctp-surface0 bg-ctp-mantle md:flex">
      <div className="flex items-center gap-2 px-4 py-5">
        <Logo className='size-8' />
        <span className="text-lg font-semibold">Kibito</span>
      </div>

      <div className="px-3">
        <button
          type="button"
          className="flex w-full items-center gap-2 rounded-xl bg-ctp-mauve px-3 py-2.5 text-sm font-medium text-ctp-base transition hover:bg-ctp-mauve/90"
        >
          <Plus size={16} />
          Novo chat
        </button>
      </div>

      <nav className="mt-6 flex-1 overflow-y-auto px-3">
        <p className="px-2 pb-2 text-xs font-medium text-ctp-overlay1 uppercase">Recentes</p>
        <ul className="space-y-1">
          {conversations.map((title) => (
            <li key={title}>
              <button
                type="button"
                className="flex w-full items-center gap-2 truncate rounded-lg px-2 py-2 text-left text-sm text-ctp-subtext1 transition hover:bg-ctp-surface0 hover:text-ctp-text"
              >
                <MessageSquare size={14} className="shrink-0" />
                <span className="truncate">{title}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-ctp-surface0 p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="grid size-8 place-items-center rounded-full bg-ctp-surface1 text-sm font-medium">
            L
          </div>
          <span className="text-sm text-ctp-subtext1">Lucas</span>
        </div>
      </div>
    </aside>
  )
}