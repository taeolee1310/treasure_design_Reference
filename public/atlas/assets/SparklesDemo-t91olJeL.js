var e=`import { useState } from "react";\r
\r
const DRAFT = "내일 회의 시간 바꿔도 되나요";\r
const POLISHED = "내일 회의를 오후 3시로 옮겨도 괜찮을까요?";\r
\r
export function SparklesDemo() {\r
  const [text, setText] = useState(DRAFT);\r
  const polished = text === POLISHED;\r
  return (\r
    <section className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-white p-4">\r
      <label className="grid gap-1 text-sm font-medium text-slate-900">\r
        메시지\r
        <textarea\r
          rows={3}\r
          value={text}\r
          onChange={(event) => setText(event.target.value)}\r
          className="resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal"\r
        />\r
      </label>\r
      <div className="flex gap-2">\r
        <button\r
          type="button"\r
          onClick={() => setText(POLISHED)}\r
          disabled={polished}\r
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-sm font-semibold text-white disabled:bg-violet-300"\r
        >\r
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">\r
            <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8zM19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z" />\r
          </svg>\r
          AI로 다듬기\r
        </button>\r
        {polished ? (\r
          <button\r
            type="button"\r
            onClick={() => setText(DRAFT)}\r
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"\r
          >\r
            되돌리기\r
          </button>\r
        ) : null}\r
      </div>\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {polished ? "AI가 다듬은 문장이에요" : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};