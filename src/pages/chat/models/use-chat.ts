import { useEffect, useRef, useState } from 'react'
import { streamMessage } from '@/shared/api'
import type { ChatMessage } from './type'


export function useChat() {
  const [chatId, setChatId] = useState(() => crypto.randomUUID())
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isStreaming, setIsStreaming] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => () => abortRef.current?.abort(), [])

  function updateMessage(
    id: string,
    patch: (message: ChatMessage) => ChatMessage,
  ) {
    setMessages((prev) => prev.map((m) => (m.id === id ? patch(m) : m)))
  }

  async function send(text: string) {
    if (isStreaming) return

    const assistantId = crypto.randomUUID()
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: text, status: 'done' },
      { id: assistantId, role: 'assistant', content: '', status: 'streaming' },
    ])

    const controller = new AbortController()
    abortRef.current = controller
    setIsStreaming(true)

    try {
      for await (const event of streamMessage(
        chatId,
        text,
        controller.signal,
      )) {
        switch (event.event) {
          case 'status':
            updateMessage(assistantId, (m) => ({
              ...m,
              statusLabel: event.label,
            }))
            break
          case 'token':
            updateMessage(assistantId, (m) => ({
              ...m,
              content: m.content + event.value,
              statusLabel: undefined,
            }))
            break
          case 'done':
            updateMessage(assistantId, (m) => ({ ...m, status: 'done' }))
            break
          case 'error':
            updateMessage(assistantId, (m) => ({
              ...m,
              status: 'error',
              content: m.content || event.message,
            }))
            break
        }
      }
    } catch {
      if (!controller.signal.aborted) {
        updateMessage(assistantId, (m) => ({
          ...m,
          status: 'error',
          content: m.content || 'Não foi possível falar com o Kibito.',
        }))
      }
    } finally {
      setIsStreaming(false)
    }
  }

  function reset() {
    abortRef.current?.abort()
    setMessages([])
    setChatId(crypto.randomUUID())
  }

  return { messages, isStreaming, send, reset }
}
