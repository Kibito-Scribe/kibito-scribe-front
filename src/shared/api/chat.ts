import { API_URL } from '@/shared/config/env'
import type { StreamEvent } from './chat-types'
import { readSse } from './sse'

export async function* streamMessage(
  chatId: string,
  text: string,
  signal?: AbortSignal,
): AsyncGenerator<StreamEvent> {
  const response = await fetch(`${API_URL}/chats/${chatId}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
    },
    body: JSON.stringify({ text }),
    signal,
  })

  if (!response.ok || !response.body) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  for await (const message of readSse(response.body)) {
    yield { event: message.event, ...JSON.parse(message.data) } as StreamEvent
  }
}
