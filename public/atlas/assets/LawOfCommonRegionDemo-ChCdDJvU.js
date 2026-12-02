var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function NaverMapCardExample() {\r
  const [boxed, setBoxed] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">네이버 지도</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!boxed}\r
              onClick={() => setBoxed(false)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                !boxed ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              경계 없음\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={boxed}\r
              onClick={() => setBoxed(true)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                boxed ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              카드 영역 분리\r
            </button>\r
          </div>\r
          <div className="space-y-1.5">\r
            <div className={boxed ? "rounded-lg border border-slate-200 bg-white p-2" : "px-1"}>\r
              <p className="font-semibold text-slate-900">성수 로스터리</p>\r
              <p className="text-[11px] text-emerald-700">영업 중 · 21:00 마감</p>\r
            </div>\r
            <div className={boxed ? "rounded-lg border border-slate-200 bg-white p-2" : "px-1"}>\r
              <p className="font-semibold text-slate-900">도보 길찾기</p>\r
              <p className="text-[11px] text-slate-500">성수역 3번 출구에서 6분</p>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {boxed\r
          ? "장소 정보와 길찾기를 각각 카드로 묶으면 밀도 높은 화면에서도 역할이 뚜렷해요"\r
          : "경계 없이 텍스트만 쌓으면 어느 설명이 어느 항목에 속하는지 읽기 어려워요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function LawOfCommonRegionDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="law-of-common-region"\r
      serviceLabel="네이버 지도 예시"\r
      serviceDemo={<NaverMapCardExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "영역 구분 없음",\r
            note: "배송지와 결제 금액이 한 덩어리로 섞여 경계가 불분명해요",\r
            content: (\r
              <DiffMark label="테두리·배경 경계 부재">\r
                <div className="space-y-1 text-xs text-slate-700">\r
                  <p className="font-medium text-slate-900">서울시 성동구</p>\r
                  <p className="text-slate-500">문 앞에 놓아주세요</p>\r
                  <p className="font-medium text-slate-900">결제 금액 32,000원</p>\r
                  <p className="text-slate-500">무료배송 적용</p>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "공통 영역으로 묶음",\r
            note: "같은 성격의 정보를 카드 경계 안에 담아 한눈에 분리해요",\r
            content: (\r
              <DiffMark label="배송과 결제를 별도 상자로 분리">\r
                <div className="space-y-2 text-xs">\r
                  <div className="rounded-lg border border-slate-200 bg-white p-2">\r
                    <p className="font-medium text-slate-900">서울시 성동구</p>\r
                    <p className="text-[11px] text-slate-500">문 앞에 놓아주세요</p>\r
                  </div>\r
                  <div className="rounded-lg border border-slate-200 bg-white p-2">\r
                    <p className="font-medium text-slate-900">결제 금액 32,000원</p>\r
                    <p className="text-[11px] text-slate-500">무료배송 적용</p>\r
                  </div>\r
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