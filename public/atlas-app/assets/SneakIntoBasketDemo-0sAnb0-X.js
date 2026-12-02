var e=`import { useState } from "react";\r
\r
import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
export function SneakIntoBasketDemo() {\r
  const [insurance, setInsurance] = useState(false);\r
\r
  return (\r
    <ConceptCompare\r
      tone="dark-pattern"\r
      left={{\r
        label: "다크 패턴",\r
        note: "고르지 않은 배송 보험이 자동으로 담겼어요",\r
        content: (\r
          <div className="grid gap-1.5">\r
            <p className="text-sm">린넨 셔츠 39,000원</p>\r
            <DiffMark label="동의 없이 자동 포함">\r
              <p className="text-sm">\r
                배송 보험 3,000원 <span className="text-xs text-slate-400">(자동 추가)</span>\r
              </p>\r
              <p className="mt-1.5 border-t border-rose-200 pt-1.5 text-sm font-bold tabular-nums">\r
                합계 42,000원\r
              </p>\r
            </DiffMark>\r
          </div>\r
        ),\r
      }}\r
      right={{\r
        label: "바른 방법",\r
        note: "추가 상품은 직접 고를 때만 담아요",\r
        content: (\r
          <div className="grid gap-1.5">\r
            <p className="text-sm">린넨 셔츠 39,000원</p>\r
            <DiffMark label="체크할 때만 합계 반영">\r
              <label className="flex items-center gap-2 text-sm">\r
                <input\r
                  type="checkbox"\r
                  checked={insurance}\r
                  onChange={(event) => setInsurance(event.currentTarget.checked)}\r
                />\r
                배송 보험 3,000원 추가\r
              </label>\r
              <p className="mt-1.5 border-t border-emerald-200 pt-1.5 text-sm font-bold tabular-nums">\r
                합계 {insurance ? "42,000원" : "39,000원"}\r
              </p>\r
            </DiffMark>\r
          </div>\r
        ),\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};