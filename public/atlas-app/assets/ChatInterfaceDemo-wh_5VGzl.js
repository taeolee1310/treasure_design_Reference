var e=`import { useState, type FormEvent } from "react";\r
import { ChatInterface, type ChatMessage } from "@/shared/ui/patterns/chat-interface/ChatInterface";\r
\r
const START: readonly ChatMessage[] = [\r
  { id: "1", role: "user", content: "주말 브런치 추천해 줘" },\r
  { id: "2", role: "assistant", content: "서울숲 근처 세 곳을 골라 봤어요." },\r
];\r
\r
export function ChatInterfaceDemo() {\r
  const [messages, setMessages] = useState(START);\r
  const [text, setText] = useState("");\r
\r
  function send(event: FormEvent) {\r
    event.preventDefault();\r
    const value = text.trim();\r
    if (!value) return;\r
    setMessages((current) => [\r
      ...current,\r
      { id: \`u\${current.length}\`, role: "user", content: value },\r
    ]);\r
    setText("");\r
    window.setTimeout(\r
      () =>\r
        setMessages((current) => [\r
          ...current,\r
          {\r
            id: \`a\${current.length}\`,\r
            role: "assistant",\r
            content: "좋아요. 예약이 되는 곳만 다시 골라 볼게요.",\r
          },\r
        ]),\r
      800,\r
    );\r
  }\r
\r
  return (\r
    <div className="w-80">\r
      <ChatInterface\r
        label="브런치 상담"\r
        messages={messages}\r
        newMessageLabel="새 메시지 보기"\r
        height={280}\r
        composer={\r
          <form onSubmit={send} className="flex gap-2">\r
            <input\r
              aria-label="메시지"\r
              value={text}\r
              placeholder="예약 되는 곳만 알려 줘"\r
              onChange={(event) => setText(event.target.value)}\r
              className="min-w-0 flex-1 rounded-full border border-slate-300 px-3 py-1.5 text-sm"\r
            />\r
            <button\r
              type="submit"\r
              className="rounded-full bg-slate-900 px-3 text-sm font-semibold text-white"\r
            >\r
              보내기\r
            </button>\r
          </form>\r
        }\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};