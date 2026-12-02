var e=`import { useState } from "react";\r
import { NpsScale } from "@/shared/ui/patterns/nps-scale/NpsScale";\r
\r
export function NpsScaleDemo() {\r
  const [score, setScore] = useState<number | null>(null);\r
  const [sent, setSent] = useState(false);\r
  const followUp =\r
    score === null\r
      ? ""\r
      : score >= 9\r
        ? "가장 좋았던 점은 무엇인가요?"\r
        : score >= 7\r
          ? "무엇이 더 있으면 좋을까요?"\r
          : "어떤 점이 아쉬웠나요?";\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      {sent ? (\r
        <p role="status" className="py-6 text-center text-sm font-semibold text-slate-900">\r
          의견 고마워요\r
        </p>\r
      ) : (\r
        <>\r
          <NpsScale\r
            question="친구에게 추천할 의향이 있나요?"\r
            value={score}\r
            onChange={setScore}\r
            lowLabel="전혀 아니에요"\r
            highLabel="매우 그래요"\r
          />\r
          {score !== null ? (\r
            <label className="grid gap-1 text-sm text-slate-800">\r
              {followUp}\r
              <textarea\r
                rows={2}\r
                placeholder="자유롭게 써 주세요"\r
                className="resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm"\r
              />\r
            </label>\r
          ) : null}\r
          <button\r
            type="button"\r
            disabled={score === null}\r
            onClick={() => setSent(true)}\r
            className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white disabled:bg-slate-300"\r
          >\r
            보내기\r
          </button>\r
        </>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};