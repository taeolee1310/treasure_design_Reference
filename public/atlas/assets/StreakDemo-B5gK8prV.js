var e=`import { useState } from "react";\r
import { Streak } from "@/shared/ui/patterns/streak/Streak";\r
\r
const WEEK = ["월", "화", "수", "목", "금", "토", "일"];\r
const TODAY = 3;\r
\r
export function StreakDemo() {\r
  const [recorded, setRecorded] = useState(false);\r
  return (\r
    <div className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-3">\r
      <Streak\r
        count={recorded ? 10 : 9}\r
        countLabel={(count) => \`\${count}일 연속\`}\r
        doneLabel="기록함"\r
        missedLabel="기록 없음"\r
        days={WEEK.map((label, index) => ({\r
          label,\r
          done: index < TODAY || (recorded && index === TODAY),\r
        }))}\r
      />\r
      <button\r
        type="button"\r
        disabled={recorded}\r
        onClick={() => setRecorded(true)}\r
        className="rounded-lg bg-orange-500 py-2 text-sm font-semibold text-white disabled:bg-slate-300"\r
      >\r
        {recorded ? "오늘 기록했어요" : "오늘 기록하기"}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};