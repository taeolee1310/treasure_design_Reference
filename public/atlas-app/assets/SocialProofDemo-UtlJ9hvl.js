var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  DiffMissing,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function AirbnbExample() {\r
  const [showBadge, setShowBadge] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">에어비앤비</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <div className="flex items-start justify-between gap-2">\r
            <div>\r
              {showBadge ? (\r
                <span className="inline-block rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 ring-1 ring-rose-200">\r
                  게스트 선호\r
                </span>\r
              ) : null}\r
              <p className="mt-1 text-xs font-bold text-slate-900">서울 명동 부티크 호텔</p>\r
              <p className="text-[11px] text-slate-600 tabular-nums">1박 145,000원</p>\r
            </div>\r
            {showBadge ? (\r
              <span className="shrink-0 text-right text-[11px] font-semibold text-slate-800 tabular-nums">\r
                ★ 4.92\r
                <span className="block text-[10px] font-normal text-slate-500">후기 248개</span>\r
              </span>\r
            ) : null}\r
          </div>\r
          <div className="grid grid-cols-2 gap-1.5">\r
            <button\r
              type="button"\r
              aria-pressed={!showBadge}\r
              onClick={() => setShowBadge(false)}\r
              className={\`cursor-pointer rounded-lg border py-1 text-[11px] font-medium \${\r
                !showBadge\r
                  ? "border-slate-900 bg-slate-900 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              숙소 정보만\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={showBadge}\r
              onClick={() => setShowBadge(true)}\r
              className={\`cursor-pointer rounded-lg border py-1 text-[11px] font-medium \${\r
                showBadge\r
                  ? "border-rose-600 bg-rose-600 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              게스트 선호 표시\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {showBadge\r
          ? "실제 투숙객 평점과 후기 수가 처음 가는 숙소를 고르는 근거가 돼요"\r
          : "후기와 평점이 없으면 사진과 가격만으로 품질을 가늠해야 해요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function SocialProofDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="social-proof"\r
      serviceLabel="에어비앤비 예시"\r
      serviceDemo={<AirbnbExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "정보만",\r
            note: "상품 정보만으로 판단해야 해요",\r
            content: (\r
              <>\r
                <p className="text-sm font-bold">린넨 셔츠</p>\r
                <p className="text-sm tabular-nums">39,000원</p>\r
                <DiffMissing label="다른 사람 구매·리뷰 정보 없음" className="mt-2.5" />\r
              </>\r
            ),\r
          }}\r
          right={{\r
            label: "다른 사람의 선택",\r
            note: "다른 사람의 실제 선택이 판단을 돕지만, 숫자는 사실이어야 해요",\r
            content: (\r
              <>\r
                <p className="text-sm font-bold">린넨 셔츠</p>\r
                <p className="text-sm tabular-nums">39,000원</p>\r
                <DiffMark label="실제 구매·리뷰 근거 추가" className="mt-2.5">\r
                  <p className="text-xs text-slate-700">이번 주 1,240명이 샀어요 · 리뷰 312개</p>\r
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