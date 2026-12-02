var e=`import { useState } from "react";\r
import { LineChart } from "@/shared/ui/patterns/line-chart/LineChart";\r
\r
const MONTHS = ["6월", "7월", "8월", "9월", "10월", "11월"];\r
const THIS_YEAR = { name: "올해", values: [1200, 1500, 1400, 1900, 2300, 2600] };\r
const LAST_YEAR = { name: "작년", values: [1000, 1100, 1300, 1250, 1500, 1700] };\r
\r
export function LineChartDemo() {\r
  const [compare, setCompare] = useState(true);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <LineChart\r
        title="월별 방문자 수"\r
        labels={MONTHS}\r
        series={compare ? [THIS_YEAR, LAST_YEAR] : [THIS_YEAR]}\r
        format={(value) => value.toLocaleString("ko-KR")}\r
        tableLabel="표로 보기"\r
      />\r
      <label className="flex items-center gap-2 text-sm text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={compare}\r
          onChange={(event) => setCompare(event.target.checked)}\r
        />\r
        작년과 비교\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};