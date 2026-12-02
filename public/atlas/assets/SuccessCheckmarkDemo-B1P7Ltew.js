var e=`import { useState } from "react";\r
import { SuccessCheckmark } from "@/shared/ui/patterns/success-checkmark/SuccessCheckmark";\r
\r
export function SuccessCheckmarkDemo() {\r
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");\r
\r
  function send() {\r
    setState("sending");\r
    window.setTimeout(() => setState("sent"), 800);\r
  }\r
\r
  return (\r
    <section className="grid h-64 w-64 content-center justify-items-center gap-3 rounded-3xl border border-slate-200 bg-white p-5 text-center">\r
      {state === "sent" ? (\r
        <>\r
          <SuccessCheckmark label="보냈어요" size={64} />\r
          <p role="status" className="text-base font-bold text-slate-900">\r
            보냈어요\r
          </p>\r
          <button\r
            type="button"\r
            onClick={() => setState("idle")}\r
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
          >\r
            다시 보내기\r
          </button>\r
        </>\r
      ) : (\r
        <>\r
          <p className="text-sm text-slate-600">받는 분 하늘</p>\r
          <p className="text-2xl font-bold text-slate-900 tabular-nums">50,000원</p>\r
          <button\r
            type="button"\r
            disabled={state === "sending"}\r
            onClick={send}\r
            className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:bg-blue-400"\r
          >\r
            {state === "sending" ? "보내는 중" : "보내기"}\r
          </button>\r
        </>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};