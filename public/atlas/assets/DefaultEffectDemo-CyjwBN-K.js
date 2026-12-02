var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
const AMOUNTS = ["5,000원", "10,000원", "30,000원"] as const;\r
\r
function AppleIosExample() {\r
  const [optimized, setOptimized] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">애플 iOS</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <div className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2.5 shadow-xs">\r
            <div>\r
              <p className="text-xs font-bold text-slate-900">최적화된 배터리 충전</p>\r
              <p className="text-[10px] text-slate-500">\r
                {optimized ? "기본 켜짐 · 80% 이후 속도 조절" : "직접 끔 · 항상 100%까지 충전"}\r
              </p>\r
            </div>\r
            <button\r
              type="button"\r
              role="switch"\r
              aria-checked={optimized}\r
              aria-label="최적화된 배터리 충전"\r
              onClick={() => setOptimized((current) => !current)}\r
              className={\`relative h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors \${\r
                optimized ? "bg-emerald-500" : "bg-slate-300"\r
              }\`}\r
            >\r
              <span\r
                className={\`block size-4 rounded-full bg-white shadow transition-transform \${\r
                  optimized ? "translate-x-4.5" : "translate-x-0.5"\r
                }\`}\r
              />\r
            </button>\r
          </div>\r
          <p className="text-[11px] leading-snug text-slate-600">\r
            배터리 노화를 줄이도록 충전 패턴을 학습해 80% 이후 충전을 천천히 마쳐요.\r
          </p>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {optimized\r
          ? "배터리 보호에 이로운 값을 기본으로 켜 두어 대부분 그대로 써요"\r
          : "기본값을 직접 껐어요 · 원하면 언제든 쉽게 바꿀 수 있어야 해요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function DefaultEffectDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="default-effect"\r
      serviceLabel="애플 iOS 예시"\r
      serviceDemo={<AppleIosExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "기본값 없음",\r
            note: "아무것도 골라져 있지 않으면 직접 정해야 해요",\r
            content: (\r
              <>\r
                <p className="text-sm font-bold">기부 금액</p>\r
                <DiffMark label="초기 선택 없음" className="mt-2">\r
                  <div className="grid grid-cols-3 gap-1 text-xs">\r
                    {AMOUNTS.map((amount) => (\r
                      <label\r
                        key={amount}\r
                        className="cursor-pointer rounded-lg border border-slate-200 bg-white py-2 text-center has-checked:border-slate-900 has-checked:bg-slate-100"\r
                      >\r
                        <input type="radio" name="donate-a" className="sr-only" />\r
                        {amount}\r
                      </label>\r
                    ))}\r
                  </div>\r
                </DiffMark>\r
              </>\r
            ),\r
          }}\r
          right={{\r
            label: "기본값 있음",\r
            note: "미리 정한 값을 그대로 고르는 사람이 많아요. 사용자에게 이로운 값을 기본으로 두세요",\r
            content: (\r
              <>\r
                <p className="text-sm font-bold">기부 금액</p>\r
                <DiffMark label="10,000원 기본 선택" className="mt-2">\r
                  <div className="grid grid-cols-3 gap-1 text-xs">\r
                    {AMOUNTS.map((amount) => (\r
                      <label\r
                        key={amount}\r
                        className="cursor-pointer rounded-lg border border-slate-200 bg-white py-2 text-center has-checked:border-blue-600 has-checked:bg-blue-50 has-checked:font-semibold"\r
                      >\r
                        <input\r
                          type="radio"\r
                          name="donate-b"\r
                          defaultChecked={amount === "10,000원"}\r
                          className="sr-only"\r
                        />\r
                        {amount}\r
                      </label>\r
                    ))}\r
                  </div>\r
                  <p className="mt-1.5 text-xs text-slate-500">가장 많이 고른 금액이에요</p>\r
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