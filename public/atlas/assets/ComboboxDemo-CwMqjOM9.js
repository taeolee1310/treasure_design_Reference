var e=`import { useState } from "react";\r
\r
import { Combobox } from "@/shared/ui/patterns/combobox/Combobox";\r
\r
const CITIES = [\r
  "서울",\r
  "부산",\r
  "인천",\r
  "대구",\r
  "대전",\r
  "광주",\r
  "울산",\r
  "세종",\r
  "수원",\r
  "울릉도",\r
] as const;\r
\r
export function ComboboxDemo() {\r
  const [city, setCity] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2 pb-40">\r
      <Combobox\r
        label="도시"\r
        placeholder="도시 이름을 입력하세요"\r
        emptyText="일치하는 도시가 없어요"\r
        options={CITIES}\r
        value={city}\r
        onChange={setCity}\r
      />\r
      <p className="text-sm text-slate-600">{city ? \`선택한 도시: \${city}\` : ""}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};