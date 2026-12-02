var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
export function HiddenCostsDemo() {\r
  return (\r
    <ConceptCompare\r
      tone="dark-pattern"\r
      left={{\r
        label: "다크 패턴",\r
        note: "마지막 결제 단계에서 처음 붙는 비용이에요",\r
        content: (\r
          <div className="grid gap-2">\r
            <div>\r
              <p className="text-xs text-slate-500">상품 페이지</p>\r
              <p className="text-lg font-bold tabular-nums">39,000원</p>\r
            </div>\r
            <DiffMark label="결제 직전 +6,900원 추가">\r
              <p className="text-xs text-slate-500">결제 단계</p>\r
              <p className="text-lg font-bold tabular-nums">45,900원</p>\r
              <p className="text-xs text-rose-600">수수료·배송비 추가</p>\r
            </DiffMark>\r
          </div>\r
        ),\r
      }}\r
      right={{\r
        label: "바른 방법",\r
        note: "처음부터 모든 비용이 든 가격을 보여 줘요",\r
        content: (\r
          <div className="grid gap-2">\r
            <DiffMark label="처음부터 총액 안내">\r
              <p className="text-xs text-slate-500">상품 페이지</p>\r
              <p className="text-lg font-bold tabular-nums">45,900원</p>\r
              <p className="text-xs text-slate-600">배송비·수수료 포함</p>\r
            </DiffMark>\r
            <div>\r
              <p className="text-xs text-slate-500">결제 단계</p>\r
              <p className="text-lg font-bold tabular-nums">45,900원</p>\r
            </div>\r
          </div>\r
        ),\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};