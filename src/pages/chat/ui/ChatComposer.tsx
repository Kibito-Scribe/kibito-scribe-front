import { ArrowUp } from 'lucide-react'

export function ChatComposer() {
  return (
    <form className="flex items-end gap-2 rounded-3xl border border-ctp-surface1 bg-ctp-mantle p-2 pl-5 shadow-lg transition focus-within:border-ctp-mauve">
      <textarea
        rows={1}
        placeholder="Pergunte ao Kibito sobre seus vídeos..."
        className="field-sizing-content max-h-48 flex-1 resize-none bg-transparent py-2 outline-none placeholder:text-ctp-overlay0"
      />
      <button
        type="submit"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-ctp-mauve text-ctp-base transition hover:bg-ctp-mauve/90"
      >
        <ArrowUp size={18} />
      </button>
    </form>
  )
}