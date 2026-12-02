var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function CoupangProductExample() {\r
  const [balanced, setBalanced] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">쿠팡</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!balanced}\r
              onClick={() => setBalanced(false)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                !balanced ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              별점만 강조\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={balanced}\r
              onClick={() => setBalanced(true)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                balanced ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              배송·반품 함께 표기\r
            </button>\r
          </div>\r
          <div className="space-y-1 rounded-lg border border-slate-200 bg-white p-2.5">\r
            <p className="font-semibold text-slate-900">리넨 셔츠 · 39,000원</p>\r
            <p className="font-semibold text-amber-600">★ 4.9 (후기 1,240)</p>\r
            {balanced ? (\r
              <p className="text-[11px] text-slate-600">해외 배송 7일 소요 · 반품비 3,000원</p>\r
            ) : null}\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {balanced\r
          ? "높은 별점 옆에 배송 기간과 반품 조건을 함께 보여 주면 후광에 치우치지 않고 판단해요"\r
          : "별점 하나만 크게 보이면 긴 배송 기간이나 반품 비용을 놓치기 쉬워요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function HaloEffectDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="halo-effect"\r
      serviceLabel="쿠팡 예시"\r
      serviceDemo={<CoupangProductExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "단일 강점만 부각",\r
            note: "높은 별점 하나가 다른 단점(긴 배송 기간)까지 가려 보여요",\r
            content: (\r
              <DiffMark label="별점만 강조해 핵심 조건이 묻힘">\r
                <div className="space-y-1 text-xs">\r
                  <p className="font-semibold text-slate-900">리넨 셔츠</p>\r
                  <p className="font-semibold text-amber-600">★ 4.9 최고 평점</p>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "핵심 지표 균형 표기",\r
            note: "별점과 함께 배송 기간·반품 조건을 나란히 보여 객관적으로 판단해요",\r
            content: (\r
              <DiffMark label="장단점 지표를 함께 제시">\r
                <div className="space-y-1 text-xs">\r
                  <p className="font-semibold text-slate-900">리넨 셔츠</p>\r
                  <p className="text-slate-700">★ 4.9 · 배송 7일 소요 · 반품비 3,000원</p>\r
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