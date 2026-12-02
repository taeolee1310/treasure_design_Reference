var e=`import { useState } from "react";\r
\r
import { DescriptionList } from "@/shared/ui/patterns/description-list/DescriptionList";\r
\r
function CopyValue({ value }: { readonly value: string }) {\r
  const [copied, setCopied] = useState(false);\r
  return (\r
    <span className="flex items-center gap-2">\r
      {value}\r
      <button\r
        type="button"\r
        onClick={() => {\r
          void navigator.clipboard?.writeText(value);\r
          setCopied(true);\r
        }}\r
        className="rounded border border-slate-300 px-1.5 text-xs text-slate-600 hover:bg-slate-50"\r
      >\r
        {copied ? "복사됨" : "복사"}\r
      </button>\r
    </span>\r
  );\r
}\r
\r
export function DescriptionListDemo() {\r
  return (\r
    <div className="w-full max-w-xs">\r
      <DescriptionList\r
        title="주문 정보"\r
        items={[\r
          { term: "주문 번호", details: <CopyValue value="A-1021" /> },\r
          { term: "주문일", details: "2026년 11월 23일" },\r
          { term: "결제 수단", details: "카드 (일시불)" },\r
          { term: "배송지", details: "서울시 마포구 월드컵로 12" },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};