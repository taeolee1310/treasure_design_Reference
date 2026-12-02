var e=`import { useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";\r
\r
export interface PromptInputProps {\r
  readonly onSend: (text: string) => void;\r
  readonly onStop: () => void;\r
  /** True while an answer is being generated. */\r
  readonly generating: boolean;\r
  readonly placeholder?: string;\r
  readonly label?: string;\r
  readonly attach?: ReactNode;\r
  readonly sendLabel?: string;\r
  readonly stopLabel?: string;\r
}\r
\r
/**\r
 * Message box that grows with its text up to a few lines. Enter sends and Shift+Enter\r
 * adds a line; while an answer is generating, the send button turns into a stop\r
 * button in the same place, so it is easy to find.\r
 */\r
export function PromptInput({\r
  onSend,\r
  onStop,\r
  generating,\r
  placeholder = "무엇이든 물어보세요",\r
  label = "메시지",\r
  attach,\r
  sendLabel = "보내기",\r
  stopLabel = "멈추기",\r
}: PromptInputProps) {\r
  const id = useId();\r
  const ref = useRef<HTMLTextAreaElement>(null);\r
  const [text, setText] = useState("");\r
\r
  function send(event?: FormEvent) {\r
    event?.preventDefault();\r
    if (generating || !text.trim()) return;\r
    onSend(text.trim());\r
    setText("");\r
    if (ref.current) ref.current.style.height = "";\r
  }\r
\r
  function handleKey(event: KeyboardEvent<HTMLTextAreaElement>) {\r
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {\r
      event.preventDefault();\r
      send();\r
    }\r
  }\r
\r
  return (\r
    <form\r
      onSubmit={send}\r
      className="flex items-end gap-2 rounded-2xl border border-slate-300 bg-white p-2 focus-within:ring-2 focus-within:ring-blue-600"\r
    >\r
      {attach}\r
      <label htmlFor={id} className="sr-only">\r
        {label}\r
      </label>\r
      <textarea\r
        ref={ref}\r
        id={id}\r
        rows={1}\r
        value={text}\r
        placeholder={placeholder}\r
        onChange={(event) => {\r
          setText(event.target.value);\r
          event.target.style.height = "auto";\r
          event.target.style.height = \`\${Math.min(event.target.scrollHeight, 120)}px\`;\r
        }}\r
        onKeyDown={handleKey}\r
        className="max-h-30 min-h-8 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm outline-none"\r
      />\r
      {generating ? (\r
        <button\r
          type="button"\r
          onClick={onStop}\r
          aria-label={stopLabel}\r
          className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-900 text-white"\r
        >\r
          <span aria-hidden="true" className="size-2.5 rounded-sm bg-white" />\r
        </button>\r
      ) : (\r
        <button\r
          type="submit"\r
          disabled={!text.trim()}\r
          aria-label={sendLabel}\r
          className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-900 text-white disabled:bg-slate-300"\r
        >\r
          <svg\r
            viewBox="0 0 24 24"\r
            aria-hidden="true"\r
            className="size-4 fill-none stroke-current stroke-[2.5]"\r
          >\r
            <path d="M12 19V5M6 11l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />\r
          </svg>\r
        </button>\r
      )}\r
    </form>\r
  );\r
}\r
`;export{e as default};