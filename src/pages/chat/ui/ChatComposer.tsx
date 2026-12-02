import { ArrowUp } from 'lucide-react'
import { useState, type FormEvent, type KeyboardEvent } from 'react'

type Props = { onSend: (text: string) => void; disabled: boolean }

export function ChatComposer({ onSend, disabled }: Props) {
  const [text, setText] = useState('')

  function submit(event?: FormEvent) {
    event?.preventDefault()
    const value = text.trim()
    if (!value || disabled) return
    onSend(value)
    setText('')
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <form
      onSubmit={submit}
      className="flex items-end gap-2 rounded-3xl border border-ctp-surface1 bg-ctp-mantle p-2 pl-5 shadow-lg transition focus-within:border-ctp-mauve"
    >
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        placeholder="Pergunte ao Kibito sobre seus vídeos..."
        className="field-sizing-content max-h-48 flex-1 resize-none bg-transparent py-2 outline-none placeholder:text-ctp-overlay0"
      />
      <button
        type="submit"
        disabled={disabled || !text.trim()}
        className="grid size-9 shrink-0 place-items-center rounded-full bg-ctp-mauve text-ctp-base transition hover:bg-ctp-mauve/90 disabled:opacity-40"
      >
        <ArrowUp size={18} />
      </button>
    </form>
  )
}
