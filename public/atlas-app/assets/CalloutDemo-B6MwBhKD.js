var e=`import { useState } from "react";\r
\r
import { Callout, type CalloutTone } from "@/shared/ui/patterns/callout/Callout";\r
\r
const EXAMPLES: Record<CalloutTone, string> = {\r
  note: "링크는 30분 동안만 열 수 있어요.",\r
  tip: "메일이 안 보이면 스팸함을 확인해 보세요.",\r
  warning: "링크를 다른 사람과 공유하지 마세요.",\r
};\r
\r
const TONE_LABELS: Record<CalloutTone, string> = { note: "참고", tip: "팁", warning: "주의" };\r
\r
export function CalloutDemo() {\r
  const [tone, setTone] = useState<CalloutTone>("note");\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-3">\r
      <div className="flex justify-center gap-1.5" role="group" aria-label="콜아웃 종류">\r
        {(Object.keys(EXAMPLES) as CalloutTone[]).map((option) => (\r
          <button\r
            key={option}\r
            type="button"\r
            aria-pressed={option === tone}\r
            onClick={() => setTone(option)}\r
            className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
          >\r
            {TONE_LABELS[option]}\r
          </button>\r
        ))}\r
      </div>\r
      <article className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
        <h3 className="text-sm font-semibold text-slate-900">비밀번호 재설정</h3>\r
        <p className="text-sm leading-6 text-slate-600">\r
          재설정 링크는 가입한 이메일로 보내 드려요.\r
        </p>\r
        <Callout tone={tone}>{EXAMPLES[tone]}</Callout>\r
      </article>\r
    </div>\r
  );\r
}\r
`;export{e as default};