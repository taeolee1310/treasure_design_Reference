var e=`import { useState, type FormEvent } from "react";\r
import { SendButton } from "@/shared/ui/patterns/send-animation/SendButton";\r
\r
export function SendButtonDemo() {\r
  const [text, setText] = useState("");\r
  const [sent, setSent] = useState<readonly string[]>([]);\r
\r
  function submit(event: FormEvent) {\r
    event.preventDefault();\r
    const message = text.trim();\r
    if (!message) return;\r
    setSent((current) => [...current, message]);\r
    setText("");\r
  }\r
\r
  return (\r
    <section className="flex h-72 w-72 flex-col rounded-3xl border border-slate-200 bg-slate-50">\r
      <ol\r
        aria-label="대화"\r
        className="flex flex-1 flex-col justify-end gap-2 overflow-hidden p-4 text-sm"\r
      >\r
        <li className="max-w-[75%] self-start rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-slate-900 shadow-sm">\r
          어디쯤이에요?\r
        </li>\r
        {sent.map((message, index) => (\r
          <li\r
            key={index}\r
            className="max-w-[75%] self-end rounded-2xl rounded-br-sm bg-blue-600 px-3 py-2 text-white transition duration-300 ease-out motion-reduce:transition-none starting:translate-y-3 starting:opacity-0"\r
          >\r
            {message}\r
          </li>\r
        ))}\r
      </ol>\r
      <form\r
        onSubmit={submit}\r
        className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"\r
      >\r
        <input\r
          aria-label="메시지"\r
          value={text}\r
          placeholder="곧 도착해요"\r
          onChange={(event) => setText(event.target.value)}\r
          className="min-w-0 flex-1 rounded-full border border-slate-300 px-3 py-2 text-sm"\r
        />\r
        <SendButton label="보내기" disabled={!text.trim()} />\r
      </form>\r
    </section>\r
  );\r
}\r
`;export{e as default};