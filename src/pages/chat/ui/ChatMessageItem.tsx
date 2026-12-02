import type { ChatMessage } from "../models/type"

export function ChatMessageItem({ message }: { message: ChatMessage }) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-ctp-surface0 px-4 py-2.5 whitespace-pre-wrap">
          {message.content}
        </div>
      </div>
    )
  }

  const isWaiting = message.status === 'streaming' && !message.content

  return (
    <div
      className={`leading-relaxed whitespace-pre-wrap ${message.status === 'error' ? 'text-ctp-red' : ''}`}
    >
      {isWaiting ? (
        <span className="animate-pulse text-ctp-overlay1">
          {message.statusLabel ?? 'Kibito está pensando...'}
        </span>
      ) : (
        message.content
      )}
      {message.status === 'streaming' && message.content && (
        <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-ctp-mauve align-middle" />
      )}
    </div>
  )
}
