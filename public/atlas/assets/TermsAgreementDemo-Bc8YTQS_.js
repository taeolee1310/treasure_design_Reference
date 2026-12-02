var e=`import { useState } from "react";\r
import { TermsAgreement } from "@/shared/ui/patterns/terms-agreement/TermsAgreement";\r
\r
const ITEMS = [\r
  { id: "terms", label: "이용약관", required: true },\r
  { id: "privacy", label: "개인정보 수집·이용", required: true },\r
  { id: "marketing", label: "마케팅 정보 수신", required: false },\r
];\r
\r
export function TermsAgreementDemo() {\r
  const [checked, setChecked] = useState<ReadonlySet<string>>(new Set());\r
  const [viewing, setViewing] = useState<string | null>(null);\r
  const [next, setNext] = useState(false);\r
  const ready = ITEMS.every((item) => !item.required || checked.has(item.id));\r
  const viewed = ITEMS.find((item) => item.id === viewing);\r
\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-4">\r
      <h3 className="mb-3 text-base font-bold text-slate-900">약관에 동의해 주세요</h3>\r
      <TermsAgreement\r
        items={ITEMS}\r
        checked={checked}\r
        onChange={setChecked}\r
        onView={setViewing}\r
        allLabel="전체 동의"\r
        requiredLabel="필수"\r
        optionalLabel="선택"\r
        viewLabel="보기"\r
      />\r
      {viewed ? (\r
        <p className="mt-2 rounded-lg bg-slate-50 p-2 text-xs text-slate-600">\r
          {viewed.label} 전문이 여기에 나와요.{" "}\r
          <button type="button" onClick={() => setViewing(null)} className="underline">\r
            닫기\r
          </button>\r
        </p>\r
      ) : null}\r
      <button\r
        type="button"\r
        disabled={!ready}\r
        onClick={() => setNext(true)}\r
        className="mt-3 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white disabled:bg-slate-300"\r
      >\r
        다음\r
      </button>\r
      <p role="status" className="mt-2 h-4 text-center text-xs text-slate-600">\r
        {next && ready ? "다음 단계로 넘어가요" : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};