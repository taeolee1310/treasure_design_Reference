var e=`import { useState } from "react";\r
import { RadarChart } from "@/shared/ui/patterns/radar-chart/RadarChart";\r
\r
const PRO = { name: "프로 16", values: [5, 3, 2, 4, 2] };\r
const AIR = { name: "에어 14", values: [3, 5, 5, 3, 4] };\r
\r
export function RadarChartDemo() {\r
  const [compare, setCompare] = useState(false);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <RadarChart\r
        title="노트북 비교"\r
        axes={["성능", "배터리", "가벼움", "화면", "가격"]}\r
        max={5}\r
        series={compare ? [PRO, AIR] : [PRO]}\r
        tableLabel="표로 보기"\r
      />\r
      <label className="flex items-center gap-2 text-sm text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={compare}\r
          onChange={(event) => setCompare(event.target.checked)}\r
        />\r
        에어 14와 비교\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};