var e=`import { useRef, useState } from "react";\r
import { PromptInput } from "@/shared/ui/patterns/prompt-input/PromptInput";\r
\r
export function PromptInputDemo() {\r
  const [last, setLast] = useState("주말 브런치 추천해 줘");\r
  const [generating, setGenerating] = useState(false);\r
  const timerRef = useRef(0);\r
\r
  return (\r
    <section className="grid w-80 gap-3">\r
      <p className="text-xs text-slate-600">\r
        보낸 질문: <b className="text-slate-900">{last}</b>\r
      </p>\r
      <p role="status" className="h-4 text-xs text-slate-500">\r
        {generating ? "답변을 만드는 중" : ""}\r
      </p>\r
      <PromptInput\r
        generating={generating}\r
        placeholder="무엇이든 물어보세요"\r
        label="메시지"\r
        sendLabel="보내기"\r
        stopLabel="멈추기"\r
        onSend={(text) => {\r
          setLast(text);\r
          setGenerating(true);\r
          timerRef.current = window.setTimeout(() => setGenerating(false), 1500);\r
        }}\r
        onStop={() => {\r
          window.clearTimeout(timerRef.current);\r
          setGenerating(false);\r
        }}\r
        attach={\r
          <label className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-slate-500 hover:bg-slate-100">\r
            <span className="sr-only">파일 첨부</span>\r
            <svg\r
              viewBox="0 0 24 24"\r
              aria-hidden="true"\r
              className="size-4 fill-none stroke-current stroke-2"\r
            >\r
              <path\r
                d="M21 12.5 13 20.5a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L10.7 18"\r
                strokeLinecap="round"\r
              />\r
            </svg>\r
            <input type="file" className="sr-only" />\r
          </label>\r
        }\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};