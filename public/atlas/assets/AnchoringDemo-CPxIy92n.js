var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  DiffMissing,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function SteamExample() {\r
  const [showAnchor, setShowAnchor] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">스팀</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl bg-slate-900 p-3 text-white">\r
          <div>\r
            <p className="text-xs font-bold">인디 어드벤처 에디션</p>\r
            <p className="text-[11px] text-slate-400">실제 정가 판매 이력 기준</p>\r
          </div>\r
          <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-800/90 px-2.5 py-2">\r
            {showAnchor ? (\r
              <span className="rounded bg-lime-400 px-1.5 py-0.5 text-xs font-black text-slate-950 tabular-nums">\r
                -50%\r
              </span>\r
            ) : (\r
              <span className="text-[11px] text-slate-400">할인가</span>\r
            )}\r
            <div className="text-right tabular-nums">\r
              {showAnchor ? (\r
                <span className="block text-[10px] text-slate-400 line-through">₩64,000</span>\r
              ) : null}\r
              <span className="text-sm font-bold text-lime-300">₩32,000</span>\r
            </div>\r
          </div>\r
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!showAnchor}\r
              onClick={() => setShowAnchor(false)}\r
              className={\`cursor-pointer rounded-md py-1 font-semibold \${\r
                !showAnchor ? "bg-white text-slate-950" : "bg-white/10 text-slate-300"\r
              }\`}\r
            >\r
              할인가만\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={showAnchor}\r
              onClick={() => setShowAnchor(true)}\r
              className={\`cursor-pointer rounded-md py-1 font-semibold \${\r
                showAnchor ? "bg-lime-400 text-slate-950" : "bg-white/10 text-slate-300"\r
              }\`}\r
            >\r
              정가·할인율 표시\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {showAnchor\r
          ? "실제 정가 ₩64,000이 기준점이 되어 ₩32,000의 할인 폭이 바로 체감돼요"\r
          : "₩32,000만 보면 원래 가격에 비해 얼마나 할인된 건지 알기 어려워요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function AnchoringDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="anchoring"\r
      serviceLabel="스팀 예시"\r
      serviceDemo={<SteamExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "가격만",\r
            note: "49,000원만 보면 싼지 비싼지 판단하기 어려워요",\r
            content: (\r
              <>\r
                <p className="text-sm font-bold">린넨 셔츠</p>\r
                <DiffMissing label="비교할 기준 가격 없음" className="mt-2" />\r
                <p className="mt-1.5 text-xl font-bold tabular-nums">49,000원</p>\r
              </>\r
            ),\r
          }}\r
          right={{\r
            label: "기준 가격 먼저",\r
            note: "처음 본 숫자가 기준이 돼요. 실제로 판매된 적 있는 가격만 쓰세요",\r
            content: (\r
              <>\r
                <p className="text-sm font-bold">린넨 셔츠</p>\r
                <DiffMark label="먼저 제시한 기준 가격" className="mt-2">\r
                  <p className="text-xs text-slate-500 line-through tabular-nums">정가 89,000원</p>\r
                </DiffMark>\r
                <p className="mt-1.5 text-xl font-bold tabular-nums">49,000원</p>\r
              </>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};