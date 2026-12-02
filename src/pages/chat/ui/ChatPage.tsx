import { useEffect, useRef } from 'react'
import { ChatComposer } from './ChatComposer'
import { ChatEmptyState } from './ChatEmptyState'
import { ChatMessageItem } from './ChatMessageItem'
import { ChatSidebar } from './ChatSideBar'
import { useChat } from '../models/use-chat'

export function ChatPage() {
  const { messages, isStreaming, send, reset } = useChat()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  return (
    <div className="flex h-dvh overflow-hidden">
      <ChatSidebar onNewChat={reset} />

      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto flex min-h-full max-w-3xl flex-col gap-6 px-4 py-8">
            {messages.length === 0 ? (
              <ChatEmptyState onPick={send} />
            ) : (
              messages.map((message) => (
                <ChatMessageItem key={message.id} message={message} />
              ))
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        <div className="mx-auto w-full max-w-3xl px-4 pb-4">
          <ChatComposer onSend={send} disabled={isStreaming} />
        </div>
      </main>
    </div>
  )
}
