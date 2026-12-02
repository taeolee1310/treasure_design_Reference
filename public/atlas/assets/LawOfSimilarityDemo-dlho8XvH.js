var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function FigmaToolbarExample() {\r
  const [unified, setUnified] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">피그마</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!unified}\r
              onClick={() => setUnified(false)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                !unified ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              스타일 혼용\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={unified}\r
              onClick={() => setUnified(true)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                unified ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              역할별 통일\r
            </button>\r
          </div>\r
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-2.5">\r
            <span className="font-semibold text-slate-800">랜딩 시안</span>\r
            <div className="flex items-center gap-1.5 text-[11px]">\r
              <span\r
                className={\r
                  unified\r
                    ? "rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-700"\r
                    : "rounded-full bg-emerald-600 px-2 py-1 text-white"\r
                }\r
              >\r
                복사\r
              </span>\r
              <span\r
                className={\r
                  unified\r
                    ? "rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-700"\r
                    : "rounded border border-amber-400 bg-amber-50 px-2 py-1 text-amber-900"\r
                }\r
              >\r
                내보내기\r
              </span>\r
              <span className="rounded-md bg-blue-600 px-2 py-1 font-medium text-white">공유</span>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {unified\r
          ? "보조 도구(복사·내보내기)를 같은 스타일로 통일하면 핵심 버튼(공유)이 또렷해져요"\r
          : "보조 버튼마다 색과 모양이 다르면 어떤 버튼이 핵심인지 한눈에 파악하기 어려워요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function LawOfSimilarityDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="law-of-similarity"\r
      serviceLabel="피그마 예시"\r
      serviceDemo={<FigmaToolbarExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "역할과 무관한 스타일",\r
            note: "같은 보조 버튼인데 색과 모양이 제각각이라 우선순위가 안 보여요",\r
            content: (\r
              <DiffMark label="보조 동작 스타일이 불일치">\r
                <div className="flex flex-wrap gap-1.5 text-xs">\r
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-medium text-white">\r
                    저장\r
                  </span>\r
                  <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-white">공유</span>\r
                  <span className="rounded border border-amber-400 bg-amber-50 px-2.5 py-1 text-amber-900">\r
                    복사\r
                  </span>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "역할별로 통일한 스타일",\r
            note: "보조 동작을 같은 모양으로 통일하면 주요 버튼과 역할이 즉시 갈려요",\r
            content: (\r
              <DiffMark label="주요 1개 + 보조 스타일 통일">\r
                <div className="flex flex-wrap gap-1.5 text-xs">\r
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-medium text-white">\r
                    저장\r
                  </span>\r
                  <span className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-slate-700">\r
                    공유\r
                  </span>\r
                  <span className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-slate-700">\r
                    복사\r
                  </span>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};