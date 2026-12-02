var e=`import { useState } from "react";\r
import { Treemap } from "@/shared/ui/patterns/treemap/Treemap";\r
\r
const DEVICES = {\r
  phone: {\r
    label: "휴대폰",\r
    data: [\r
      ["사진", 42],\r
      ["동영상", 28],\r
      ["앱", 18],\r
      ["문서", 6],\r
      ["기타", 6],\r
    ],\r
  },\r
  tablet: {\r
    label: "태블릿",\r
    data: [\r
      ["동영상", 48],\r
      ["앱", 22],\r
      ["사진", 14],\r
      ["문서", 10],\r
      ["기타", 6],\r
    ],\r
  },\r
} as const;\r
\r
export function TreemapDemo() {\r
  const [device, setDevice] = useState<keyof typeof DEVICES>("phone");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">기기</legend>\r
        {(Object.keys(DEVICES) as (keyof typeof DEVICES)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="treemap-device"\r
              className="sr-only"\r
              checked={device === id}\r
              onChange={() => setDevice(id)}\r
            />\r
            {DEVICES[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <Treemap\r
        title="저장 공간"\r
        data={DEVICES[device].data.map(([label, value]) => ({ label, value }))}\r
        format={(value) => \`\${value}GB\`}\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};