var e=`import { useState } from "react";\r
import { DormantAccount } from "@/shared/ui/patterns/dormant-account/DormantAccount";\r
\r
export function DormantAccountDemo() {\r
  const [active, setActive] = useState(false);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      {active ? (\r
        <p role="status" className="text-sm text-slate-700">\r
          다시 오신 걸 환영해요. 적립금과 주문 내역을 그대로 돌려놓았어요\r
        </p>\r
      ) : (\r
        <DormantAccount\r
          account="haneul@kakao.com"\r
          since="2025년 3월 2일"\r
          kept={["적립금 4,200원", "주문 내역 12건", "배송지 2곳"]}\r
          onReactivate={() => setActive(true)}\r
          labels={{\r
            title: "휴면 계정이에요",\r
            body: (since) => \`1년 동안 로그인하지 않아 \${since}에 휴면 계정으로 바꿨어요\`,\r
            keptTitle: "따로 보관해 둔 정보",\r
            reactivate: "휴면 풀고 이어서 쓰기",\r
          }}\r
        />\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};