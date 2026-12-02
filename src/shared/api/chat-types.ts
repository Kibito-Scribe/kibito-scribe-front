export type StreamEvent =
  | { event: 'run.started'; run_id: string }
  | { event: 'status'; label: string; tool: string | null }
  | { event: 'token'; value: string }
  | { event: 'citation'; value: string }
  | { event: 'done'; run_id: string }
  | { event: 'error'; code: string; message: string }
