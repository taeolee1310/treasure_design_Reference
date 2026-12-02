var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function NotionExample() {\r
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">노션</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={billing === "monthly"}\r
              onClick={() => setBilling("monthly")}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                billing === "monthly"\r
                  ? "bg-white font-semibold text-slate-900 shadow-xs"\r
                  : "text-slate-600"\r
              }\`}\r
            >\r
              월 결제\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={billing === "annual"}\r
              onClick={() => setBilling("annual")}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                billing === "annual"\r
                  ? "bg-white font-semibold text-slate-900 shadow-xs"\r
                  : "text-slate-600"\r
              }\`}\r
            >\r
              연 결제 · 20% 절약\r
            </button>\r
          </div>\r
          <div>\r
            <div className="flex items-baseline gap-1.5">\r
              <p className="text-lg font-bold text-slate-900 tabular-nums">\r
                {billing === "annual" ? "월 $8" : "월 $10"}\r
              </p>\r
              {billing === "annual" ? (\r
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">\r
                  20% 절약\r
                </span>\r
              ) : null}\r
            </div>\r
            <p className="text-[11px] text-slate-500 tabular-nums">\r
              {billing === "annual" ? "연 $96 일시 결제" : "연 환산 $120"}\r
            </p>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {billing === "annual"\r
          ? "연 $96 대신 ‘월 $8 · 20% 절약’으로 표현하면 부담이 작게 느껴져요"\r
          : "월 단위로 보면 결제 총액보다 매달 나가는 금액에 시선이 가요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function FramingEffectDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="framing-effect"\r
      serviceLabel="노션 예시"\r
      serviceDemo={<NotionExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "지방 20%",\r
            note: "지방 20%라고 하면 지방이 많아 보여요",\r
            content: (\r
              <>\r
                <p className="text-sm font-bold">플레인 요거트</p>\r
                <DiffMark label="단점 비율로 표현" className="mt-2">\r
                  <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">\r
                    지방 20%\r
                  </p>\r
                </DiffMark>\r
              </>\r
            ),\r
          }}\r
          right={{\r
            label: "무지방 80%",\r
            note: "같은 요거트도 무지방 80%라고 하면 더 건강해 보여요",\r
            content: (\r
              <>\r
                <p className="text-sm font-bold">플레인 요거트</p>\r
                <DiffMark label="같은 수치의 긍정 표현" className="mt-2">\r
                  <p className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">\r
                    무지방 80%\r
                  </p>\r
                </DiffMark>\r
              </>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};