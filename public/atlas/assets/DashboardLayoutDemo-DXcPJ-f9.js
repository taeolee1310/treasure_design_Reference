var e=`import { useState } from "react";\r
\r
import { DashboardLayout } from "@/shared/ui/patterns/dashboard-layout/DashboardLayout";\r
\r
const DATA = {\r
  week: {\r
    metrics: [\r
      ["방문", "4,210", "+8%", true],\r
      ["주문", "312", "+3%", true],\r
      ["환불", "9", "-2%", false],\r
    ],\r
    bars: [40, 55, 48, 70, 62, 80, 75],\r
  },\r
  month: {\r
    metrics: [\r
      ["방문", "18,940", "+12%", true],\r
      ["주문", "1,284", "+6%", true],\r
      ["환불", "41", "+4%", false],\r
    ],\r
    bars: [50, 62, 58, 66, 74, 70, 88],\r
  },\r
} as const;\r
\r
export function DashboardLayoutDemo() {\r
  const [period, setPeriod] = useState<keyof typeof DATA>("week");\r
  const data = DATA[period];\r
\r
  return (\r
    <div className="w-full max-w-sm">\r
      <DashboardLayout\r
        toolbar={\r
          <div role="group" aria-label="기간" className="flex gap-1 text-xs">\r
            {[\r
              ["week", "이번 주"],\r
              ["month", "이번 달"],\r
            ].map(([value, label]) => (\r
              <button\r
                key={value}\r
                type="button"\r
                aria-pressed={period === value}\r
                onClick={() => setPeriod(value as keyof typeof DATA)}\r
                className="rounded-md border border-slate-300 px-2 py-1 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
              >\r
                {label}\r
              </button>\r
            ))}\r
          </div>\r
        }\r
        metrics={data.metrics.map(([label, value, change, positive]) => ({\r
          label,\r
          value,\r
          change: \`\${change} \${positive ? "증가" : "감소"}\`,\r
          positive,\r
        }))}\r
        chart={\r
          <figure>\r
            <figcaption className="text-xs text-slate-500">일별 방문</figcaption>\r
            <div aria-hidden="true" className="mt-2 flex h-16 items-end gap-1.5">\r
              {data.bars.map((bar, index) => (\r
                <span\r
                  key={index}\r
                  className="flex-1 rounded-t bg-blue-500"\r
                  style={{ height: \`\${bar}%\` }}\r
                />\r
              ))}\r
            </div>\r
          </figure>\r
        }\r
        detail={<p className="px-3 py-2 text-xs text-slate-600">가장 많이 본 상품: 린넨 셔츠</p>}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};