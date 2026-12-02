import { BookOpen, Clapperboard, FileText, Search } from 'lucide-react'

const suggestions = [
  {
    icon: BookOpen,
    title: 'Gerar apostila',
    description: 'a partir da aula de Funções',
    prompt: 'Gere uma apostila a partir da aula de Funções.',
  },
  {
    icon: FileText,
    title: 'Resumir vídeo',
    description: 'em tópicos com os minutos',
    prompt: 'Resuma o vídeo em tópicos, com os minutos de cada parte.',
  },
  {
    icon: Clapperboard,
    title: 'Roteiro de stories',
    description: 'com base no último reels',
    prompt: 'Crie um roteiro de stories com base no último reels.',
  },
  {
    icon: Search,
    title: 'Onde eu explico...',
    description: 'encontre o trecho exato do vídeo',
    prompt: 'Em qual vídeo e minuto eu explico closures?',
  },
]

export function ChatEmptyState({
  onPick,
}: {
  onPick: (prompt: string) => void
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold">
          Olá! O que vamos <span className="text-ctp-mauve">criar</span> hoje?
        </h1>
        <p className="text-ctp-subtext0">
          Pergunte sobre seus vídeos e eu te levo direto ao minuto certo.
        </p>
      </div>

      <div className="grid w-full gap-3 sm:grid-cols-2">
        {suggestions.map(({ icon: Icon, title, description, prompt }) => (
          <button
            key={title}
            type="button"
            onClick={() => onPick(prompt)}
            className="group flex items-start gap-3 rounded-2xl border border-ctp-surface0 bg-ctp-mantle p-4 text-left transition hover:border-ctp-mauve/50 hover:bg-ctp-surface0/50"
          >
            <Icon size={18} className="mt-0.5 shrink-0 text-ctp-mauve" />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-sm text-ctp-subtext0">{description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
