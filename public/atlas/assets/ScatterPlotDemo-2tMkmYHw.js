var e=`import { useState } from "react";\r
import { ScatterPlot } from "@/shared/ui/patterns/scatter-plot/ScatterPlot";\r
\r
const DELIVERIES = [\r
  { x: 3, y: 2 },\r
  { x: 5, y: 2.5 },\r
  { x: 7, y: 3 },\r
  { x: 9, y: 3.5 },\r
  { x: 12, y: 4 },\r
  { x: 14, y: 5 },\r
  { x: 16, y: 4.5 },\r
  { x: 19, y: 6 },\r
  { x: 22, y: 6.5 },\r
  { x: 25, y: 7 },\r
  { x: 28, y: 8 },\r
  { x: 31, y: 8.5 },\r
  { x: 35, y: 9.5 },\r
  { x: 8, y: 10 },\r
];\r
\r
export function ScatterPlotDemo() {\r
  const [mean, setMean] = useState(false);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <ScatterPlot\r
        title="배송 거리와 걸린 시간"\r
        points={DELIVERIES}\r
        xLabel="거리(km)"\r
        yLabel="시간"\r
        xMax={40}\r
        yMax={12}\r
        showMean={mean}\r
        describe={(p) => \`\${p.x}km · \${p.y}시간\`}\r
        meanLabel={(x, y) => \`평균 \${x}km · \${y}시간\`}\r
        tableLabel="표로 보기"\r
      />\r
      <label className="flex items-center gap-2 text-sm text-slate-700">\r
        <input type="checkbox" checked={mean} onChange={(event) => setMean(event.target.checked)} />\r
        평균선 보기\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};