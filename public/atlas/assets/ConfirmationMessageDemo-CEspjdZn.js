var e=`import { useRef, useState, type FormEvent } from "react";\r
\r
import { ConfirmationMessage } from "@/shared/ui/patterns/confirmation-message/ConfirmationMessage";\r
\r
export function ConfirmationMessageDemo() {\r
  const [sent, setSent] = useState(false);\r
  const [text, setText] = useState("배송지를 바꾸고 싶어요");\r
  const textareaRef = useRef<HTMLTextAreaElement>(null);\r
\r
  function handleSubmit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    if (text.trim()) setSent(true);\r
  }\r
\r
  if (sent) {\r
    return (\r
      <div className="w-full max-w-xs">\r
        <ConfirmationMessage\r
          title="문의를 보냈어요"\r
          action={\r
            <button\r
              type="button"\r
              onClick={() => {\r
                setText("");\r
                setSent(false);\r
                requestAnimationFrame(() => textareaRef.current?.focus());\r
              }}\r
              className="text-sm font-medium text-slate-900 underline underline-offset-2"\r
            >\r
              새 문의 쓰기\r
            </button>\r
          }\r
        >\r
          접수 번호 Q-2048\r
          <br />\r
          영업일 1일 안에 이메일로 답해 드려요.\r
        </ConfirmationMessage>\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <form\r
      onSubmit={handleSubmit}\r
      className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4"\r
    >\r
      <label htmlFor="confirmation-message-demo" className="text-sm font-semibold text-slate-900">\r
        문의 내용\r
      </label>\r
      <textarea\r
        ref={textareaRef}\r
        id="confirmation-message-demo"\r
        rows={3}\r
        value={text}\r
        onChange={(event) => setText(event.target.value)}\r
        className="mt-2 block w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm"\r
      />\r
      <button\r
        type="submit"\r
        className="mt-3 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
      >\r
        보내기\r
      </button>\r
    </form>\r
  );\r
}\r
`;export{e as default};