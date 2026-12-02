var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
const DAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] as const;\r
\r
function GitHubExample() {\r
  const [committed, setCommitted] = useState(false);\r
  const streak = committed ? 14 : 13;\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">깃허브</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <div>\r
            <div className="flex items-center justify-between text-xs">\r
              <span className="font-bold text-slate-900">커밋 잔디 기록</span>\r
              <span className="font-bold text-emerald-700 tabular-nums">연속 {streak}일</span>\r
            </div>\r
            <div className="mt-2 grid grid-cols-7 gap-1" aria-hidden="true">\r
              {DAYS.map((day) => {\r
                const filled = day <= streak;\r
                return (\r
                  <span\r
                    key={day}\r
                    className={\`h-4 rounded \${\r
                      filled\r
                        ? day === 14\r
                          ? "bg-emerald-600"\r
                          : day % 3 === 0\r
                            ? "bg-emerald-500"\r
                            : "bg-emerald-300"\r
                        : "border border-dashed border-slate-300 bg-white"\r
                    }\`}\r
                  />\r
                );\r
              })}\r
            </div>\r
          </div>\r
          <button\r
            type="button"\r
            onClick={() => setCommitted((current) => !current)}\r
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"\r
          >\r
            {committed ? "오늘 기록 되돌리기" : "오늘 커밋 기록하기"}\r
          </button>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {committed\r
          ? "연속 14일 달성 · 쌓아 온 기록이 보이면 흐름을 끊지 않고 이어 가고 싶어져요"\r
          : "13일째 채운 칸이 보이면 마지막 빈 칸도 마저 채우고 싶어져요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function SunkCostDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="sunk-cost-effect"\r
      serviceLabel="깃허브 예시"\r
      serviceDemo={<GitHubExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "누적 기록 미표시",\r
            note: "어제까지 얼마나 했는지 안 보이면 하루 걸러도 체감이 적어요",\r
            content: (\r
              <DiffMark label="축적된 노력 비가시화">\r
                <p className="text-sm font-bold">오늘의 학습</p>\r
                <p className="mt-1 text-xs text-slate-500">지난 기록 없이 단발성 시작</p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "연속 기록 시각화",\r
            note: "쌓아 온 노력이 보이면 습관을 이어 가지만, 쉬는 날 배려도 함께 두세요",\r
            content: (\r
              <DiffMark label="누적 투자 가시화">\r
                <p className="text-sm font-bold text-blue-800">연속 13일 기록 중</p>\r
                <p className="mt-1 text-xs text-slate-600">오늘 한 칸을 채우면 2주 연속 달성</p>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};