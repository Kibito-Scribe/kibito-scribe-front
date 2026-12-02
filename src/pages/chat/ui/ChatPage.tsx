import { ChatComposer } from './ChatComposer'
import { ChatEmptyState } from './ChatEmptyState'
import { ChatSidebar } from './ChatSideBar'

export function ChatPage() {
  return (
    <div className="flex h-dvh overflow-hidden">
      <ChatSidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto flex h-full max-w-3xl flex-col px-4 py-8">
            <ChatEmptyState />
          </div>
        </div>

        <div className="mx-auto w-full max-w-3xl px-4 pb-4">
          <ChatComposer />
        </div>
      </main>
    </div>
  )
}
