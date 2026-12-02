var e=`import { useState } from "react";\r
\r
import { Select } from "@/shared/ui/patterns/select/Select";\r
\r
const REGIONS = [\r
  { value: "seoul", label: "서울" },\r
  { value: "busan", label: "부산" },\r
  { value: "daegu", label: "대구" },\r
  { value: "ulleungdo", label: "울릉도" },\r
] as const;\r
\r
export function SelectDemo() {\r
  const [region, setRegion] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <Select\r
        label="지역"\r
        placeholder="지역을 고르세요"\r
        hint="배송비가 지역마다 달라요"\r
        options={REGIONS}\r
        value={region}\r
        onChange={setRegion}\r
      />\r
      <p role="status" className="min-h-5 text-sm text-slate-700">\r
        {region === ""\r
          ? ""\r
          : region === "ulleungdo"\r
            ? "울릉도는 배송비 3,000원이 더 붙어요"\r
            : "기본 배송비가 적용돼요"}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};