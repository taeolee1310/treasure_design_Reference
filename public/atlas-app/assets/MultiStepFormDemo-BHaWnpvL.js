var e=`import { useState } from "react";\r
\r
import { MultiStepForm } from "@/shared/ui/patterns/multi-step-form/MultiStepForm";\r
\r
const fieldClass = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm";\r
\r
export function MultiStepFormDemo() {\r
  const [name, setName] = useState("김하늘");\r
  const [address, setAddress] = useState("서울시 마포구");\r
  const [payment, setPayment] = useState("카드");\r
  const [done, setDone] = useState(false);\r
\r
  if (done) {\r
    return (\r
      <div className="text-center">\r
        <p role="status" className="text-sm font-semibold text-slate-900">\r
          주문을 마쳤어요\r
        </p>\r
        <button\r
          type="button"\r
          onClick={() => setDone(false)}\r
          className="mt-2 text-xs text-slate-500 underline"\r
        >\r
          처음부터\r
        </button>\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4">\r
      <MultiStepForm\r
        progressLabel={(current, total) => \`\${current}/\${total}단계\`}\r
        prevLabel="이전"\r
        nextLabel="다음"\r
        submitLabel="주문하기"\r
        onComplete={() => setDone(true)}\r
        steps={[\r
          {\r
            id: "address",\r
            title: "배송지",\r
            content: (\r
              <div className="space-y-2">\r
                <label className="block text-xs text-slate-600">\r
                  이름\r
                  <input\r
                    value={name}\r
                    onChange={(event) => setName(event.target.value)}\r
                    className={fieldClass}\r
                  />\r
                </label>\r
                <label className="block text-xs text-slate-600">\r
                  주소\r
                  <input\r
                    value={address}\r
                    onChange={(event) => setAddress(event.target.value)}\r
                    className={fieldClass}\r
                  />\r
                </label>\r
              </div>\r
            ),\r
          },\r
          {\r
            id: "payment",\r
            title: "결제 수단",\r
            content: (\r
              <fieldset className="space-y-1.5 text-sm">\r
                <legend className="sr-only">결제 수단</legend>\r
                {["카드", "계좌이체"].map((option) => (\r
                  <label key={option} className="flex items-center gap-2">\r
                    <input\r
                      type="radio"\r
                      name="payment"\r
                      checked={payment === option}\r
                      onChange={() => setPayment(option)}\r
                    />\r
                    {option}\r
                  </label>\r
                ))}\r
              </fieldset>\r
            ),\r
          },\r
          {\r
            id: "review",\r
            title: "확인",\r
            content: (\r
              <dl className="space-y-1 text-sm text-slate-700">\r
                <div className="flex gap-2">\r
                  <dt className="text-slate-500">배송지</dt>\r
                  <dd>\r
                    {name} · {address}\r
                  </dd>\r
                </div>\r
                <div className="flex gap-2">\r
                  <dt className="text-slate-500">결제</dt>\r
                  <dd>{payment}</dd>\r
                </div>\r
              </dl>\r
            ),\r
          },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};