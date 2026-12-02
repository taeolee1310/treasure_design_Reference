var e=`import { useState } from "react";\r
import { SuccessScreen } from "@/shared/ui/patterns/success-screen/SuccessScreen";\r
\r
export function SuccessScreenDemo() {\r
  const [paid, setPaid] = useState(false);\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-5">\r
      {paid ? (\r
        <SuccessScreen\r
          title="결제를 마쳤어요"\r
          details={[\r
            { label: "주문 번호", value: "2481" },\r
            { label: "결제 금액", value: "39,000원" },\r
            { label: "도착 예정", value: "11월 25일 (수)" },\r
          ]}\r
          primary={\r
            <button\r
              type="button"\r
              className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
            >\r
              주문 내역 보기\r
            </button>\r
          }\r
          secondary={\r
            <button\r
              type="button"\r
              onClick={() => setPaid(false)}\r
              className="rounded-lg py-2 text-sm text-slate-600 hover:bg-slate-100"\r
            >\r
              쇼핑 계속하기\r
            </button>\r
          }\r
        />\r
      ) : (\r
        <div className="grid gap-4">\r
          <h3 className="text-base font-bold text-slate-900">주문서</h3>\r
          <p className="flex justify-between text-sm text-slate-700">\r
            <span>린넨 셔츠</span>\r
            <span>39,000원</span>\r
          </p>\r
          <button\r
            type="button"\r
            onClick={() => setPaid(true)}\r
            className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
          >\r
            39,000원 결제하기\r
          </button>\r
        </div>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};