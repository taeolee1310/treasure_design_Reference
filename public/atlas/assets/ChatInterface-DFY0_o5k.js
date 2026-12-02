var e=`import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";\r
\r
export interface ChatMessage {\r
  readonly id: string;\r
  readonly role: "user" | "assistant";\r
  readonly content: ReactNode;\r
}\r
\r
export interface ChatInterfaceProps {\r
  readonly label: string;\r
  readonly messages: readonly ChatMessage[];\r
  /** Input area, usually a PromptInput. */\r
  readonly composer: ReactNode;\r
  readonly newMessageLabel?: string;\r
  readonly height?: number;\r
}\r
\r
/**\r
 * Conversation as a log: your messages on the right, the assistant's on the left. It\r
 * sticks to the newest message while you are at the bottom; if you scrolled up to\r
 * read, it stays put and offers a button to jump to the new message instead.\r
 */\r
export function ChatInterface({\r
  label,\r
  messages,\r
  composer,\r
  newMessageLabel = "새 메시지 보기",\r
  height = 320,\r
}: ChatInterfaceProps) {\r
  const listRef = useRef<HTMLDivElement>(null);\r
  const atBottomRef = useRef(true);\r
  const [unseen, setUnseen] = useState(false);\r
\r
  useLayoutEffect(() => {\r
    const list = listRef.current;\r
    if (!list) return;\r
    if (atBottomRef.current) list.scrollTop = list.scrollHeight;\r
  }, [messages]);\r
\r
  useEffect(() => {\r
    if (!atBottomRef.current && messages.length) setUnseen(true);\r
  }, [messages.length]);\r
\r
  function jump() {\r
    const list = listRef.current;\r
    if (list) list.scrollTo?.({ top: list.scrollHeight, behavior: "smooth" });\r
    setUnseen(false);\r
  }\r
\r
  return (\r
    <section\r
      aria-label={label}\r
      className="relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"\r
      style={{ height }}\r
    >\r
      <div\r
        ref={listRef}\r
        role="log"\r
        aria-live="polite"\r
        tabIndex={0}\r
        onScroll={(event) => {\r
          const list = event.currentTarget;\r
          atBottomRef.current = list.scrollHeight - list.scrollTop - list.clientHeight < 24;\r
          if (atBottomRef.current) setUnseen(false);\r
        }}\r
        className="flex flex-1 flex-col gap-2 overflow-y-auto p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"\r
      >\r
        {messages.map((message) => (\r
          <div\r
            key={message.id}\r
            className={\`max-w-[85%] rounded-2xl px-3 py-2 text-sm \${message.role === "user" ? "self-end rounded-br-sm bg-slate-900 text-white" : "self-start rounded-bl-sm bg-white text-slate-900 shadow-sm"}\`}\r
          >\r
            <span className="sr-only">{message.role === "user" ? "나: " : "답변: "}</span>\r
            {message.content}\r
          </div>\r
        ))}\r
      </div>\r
      {unseen ? (\r
        <button\r
          type="button"\r
          onClick={jump}\r
          className="absolute bottom-20 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-3 py-1 text-xs text-white shadow"\r
        >\r
          {newMessageLabel}\r
        </button>\r
      ) : null}\r
      <div className="border-t border-slate-200 bg-white p-2">{composer}</div>\r
    </section>\r
  );\r
}\r
`;export{e as default};