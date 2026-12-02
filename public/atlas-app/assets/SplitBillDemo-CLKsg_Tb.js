var e=`import { useState } from "react";\r
\r
import { SplitBill } from "@/shared/ui/patterns/split-bill/SplitBill";\r
\r
export function SplitBillDemo() {\r
  const [sent, setSent] = useState(false);\r
\r
  return (\r
    <section className="w-full max-w-xs space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <div className="flex items-baseline justify-between">\r
        <h3 className="font-semibold text-slate-900">저녁 식사</h3>\r
        <p className="text-sm text-slate-700 tabular-nums">50,000원 · 3명</p>\r
      </div>\r
      <SplitBill\r
        total={50000}\r
        people={["나", "민지", "도윤"]}\r
        onRequest={() => setSent(true)}\r
        labels={{\r
          people: "나눌 사람",\r
          balanced: "합계가 맞아요",\r
          remaining: (amount) => \`남은 금액 \${amount}\`,\r
          over: (amount) => \`\${amount} 초과\`,\r
          resplit: "나머지 다시 나누기",\r
          request: "정산 요청 보내기",\r
          edited: "수정함",\r
        }}\r
      />\r
      {sent && <p className="text-xs text-slate-600">민지, 도윤에게 정산 요청을 보냈어요</p>}\r
    </section>\r
  );\r
}\r
`;export{e as default};