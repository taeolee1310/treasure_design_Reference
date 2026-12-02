var e=`import { useState } from "react";\r
import { Histogram } from "@/shared/ui/patterns/histogram/Histogram";\r
\r
/** 80 orders, in thousands of won. */\r
const ORDERS = [\r
  25, 33, 31, 14, 15, 21, 20, 33, 44, 21, 13, 16, 35, 31, 19, 38, 21, 28, 63, 18, 35, 38, 23, 17,\r
  48, 45, 43, 33, 28, 42, 22, 15, 22, 20, 15, 16, 41, 22, 11, 21, 20, 32, 15, 23, 30, 34, 26, 12,\r
  22, 26, 18, 33, 22, 26, 28, 25, 40, 30, 31, 82, 75, 22, 33, 25, 77, 19, 26, 18, 16, 56, 52, 22,\r
  22, 78, 49, 54, 43, 15, 54, 7,\r
];\r
\r
const BINS = {\r
  narrow: { label: "1만 원씩", size: 10 },\r
  wide: { label: "2만 원씩", size: 20 },\r
};\r
\r
export function HistogramDemo() {\r
  const [bins, setBins] = useState<keyof typeof BINS>("narrow");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">구간</legend>\r
        {(Object.keys(BINS) as (keyof typeof BINS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="histogram-bins"\r
              className="sr-only"\r
              checked={bins === id}\r
              onChange={() => setBins(id)}\r
            />\r
            {BINS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <Histogram\r
        title="주문 금액 분포"\r
        values={ORDERS}\r
        min={0}\r
        max={100}\r
        binSize={BINS[bins].size}\r
        formatBin={(start, end) => \`\${start / 10}~\${end / 10}만 원\`}\r
        formatCount={(count) => \`\${count}건\`}\r
        formatEdge={(value) => \`\${value / 10}만 원\`}\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};