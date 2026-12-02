var e=`import { RuleBuilder, type Rule } from "@/shared/ui/patterns/rule-builder/RuleBuilder";\r
\r
interface Customer {\r
  readonly name: string;\r
  readonly city: string;\r
  readonly daysSincePurchase: number;\r
  readonly pushOptIn: boolean;\r
}\r
\r
const CUSTOMERS: readonly Customer[] = [\r
  { name: "김서연", city: "서울", daysSincePurchase: 12, pushOptIn: true },\r
  { name: "이도윤", city: "서울", daysSincePurchase: 45, pushOptIn: false },\r
  { name: "박지우", city: "부산", daysSincePurchase: 8, pushOptIn: true },\r
  { name: "최하은", city: "서울", daysSincePurchase: 3, pushOptIn: false },\r
  { name: "정민준", city: "인천", daysSincePurchase: 90, pushOptIn: true },\r
  { name: "강서아", city: "서울", daysSincePurchase: 27, pushOptIn: true },\r
  { name: "조예준", city: "대전", daysSincePurchase: 15, pushOptIn: false },\r
  { name: "윤지아", city: "서울", daysSincePurchase: 60, pushOptIn: false },\r
  { name: "장시우", city: "광주", daysSincePurchase: 120, pushOptIn: true },\r
  { name: "임하린", city: "서울", daysSincePurchase: 200, pushOptIn: false },\r
  { name: "한주원", city: "대구", daysSincePurchase: 40, pushOptIn: true },\r
  { name: "오채원", city: "수원", daysSincePurchase: 75, pushOptIn: false },\r
];\r
\r
const RULES: readonly Rule<Customer>[] = [\r
  { id: "seoul", label: "서울 거주", test: (customer) => customer.city === "서울" },\r
  { id: "recent", label: "최근 30일 구매", test: (customer) => customer.daysSincePurchase <= 30 },\r
  { id: "push", label: "알림 수신 동의", test: (customer) => customer.pushOptIn },\r
];\r
\r
export function RuleBuilderDemo() {\r
  return (\r
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-base font-semibold text-slate-900">쿠폰 받을 고객</h3>\r
      <RuleBuilder\r
        items={CUSTOMERS}\r
        rules={RULES}\r
        modeLabel="조건 충족 방식"\r
        modeLabels={{ all: "모두 충족", any: "하나 이상 충족" }}\r
        joinLabels={{ all: "그리고", any: "또는" }}\r
        addLabel="조건 추가"\r
        removeLabel={(label) => \`\${label} 조건 삭제\`}\r
        renderResult={(matches) => (\r
          <>\r
            대상 고객 <strong className="text-slate-900 tabular-nums">{matches.length}명</strong>\r
            <span className="text-slate-500"> · 전체 {CUSTOMERS.length}명</span>\r
          </>\r
        )}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};