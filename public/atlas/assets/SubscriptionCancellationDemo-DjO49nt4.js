var e=`import { useState } from "react";\r
import { SubscriptionCancellation } from "@/shared/ui/patterns/subscription-cancellation/SubscriptionCancellation";\r
\r
export function SubscriptionCancellationDemo() {\r
  const [result, setResult] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      {result ? (\r
        <div role="status" className="grid gap-2 text-sm text-slate-700">\r
          <p>{result}</p>\r
          <button\r
            type="button"\r
            onClick={() => setResult("")}\r
            className="justify-self-start text-xs font-medium text-slate-900 underline"\r
          >\r
            다시 구독하기\r
          </button>\r
        </div>\r
      ) : (\r
        <SubscriptionCancellation\r
          plan="뮤직 프리미엄"\r
          paidUntil="6월 30일"\r
          endings={["7월 1일부터 광고가 나와요", "저장한 곡은 그대로 남아요"]}\r
          reasons={["요금이 부담돼요", "잘 쓰지 않아요", "다른 서비스로 옮겨요"]}\r
          onCancel={() =>\r
            setResult("해지했어요. 6월 30일까지 쓸 수 있고, 그 뒤로는 결제되지 않아요")\r
          }\r
          onPause={() => setResult("7월 한 달 쉬어요. 8월 1일에 다시 결제돼요")}\r
          labels={{\r
            title: (plan) => \`\${plan} 구독을 해지할까요?\`,\r
            until: (date) => \`\${date}까지는 지금처럼 쓸 수 있어요\`,\r
            reasonLegend: "해지하는 이유 (선택)",\r
            cancel: "해지하기",\r
            pause: "한 달 쉬기",\r
          }}\r
        />\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};