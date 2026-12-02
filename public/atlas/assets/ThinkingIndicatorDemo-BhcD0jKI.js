var e=`import { useState } from "react";\r
import { ThinkingIndicator } from "@/shared/ui/patterns/thinking-indicator/ThinkingIndicator";\r
\r
export function ThinkingIndicatorDemo() {\r
  const [state, setState] = useState<"idle" | "thinking" | "answered">("idle");\r
\r
  function ask() {\r
    setState("thinking");\r
    window.setTimeout(() => setState("answered"), 4000);\r
  }\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">\r
      <p className="max-w-[85%] justify-self-end rounded-2xl rounded-br-sm bg-slate-900 px-3 py-2 text-sm text-white">\r
        주말 브런치 추천해 줘\r
      </p>\r
      <div className="min-h-10">\r
        {state === "thinking" ? (\r
          <ThinkingIndicator\r
            label="생각하는 중"\r
            showSecondsAfter={3}\r
            seconds={(value) => \`\${value}초\`}\r
          />\r
        ) : null}\r
        {state === "answered" ? (\r
          <p className="w-fit rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm shadow-sm">\r
            서울숲 근처 세 곳을 골라 봤어요.\r
          </p>\r
        ) : null}\r
      </div>\r
      <button\r
        type="button"\r
        disabled={state === "thinking"}\r
        onClick={ask}\r
        className="justify-self-start rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white disabled:bg-slate-300"\r
      >\r
        {state === "answered" ? "다시 묻기" : "질문하기"}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};