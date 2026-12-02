var e=`import { useState } from "react";\r
\r
import { CandlestickChart } from "@/shared/ui/patterns/candlestick-chart/CandlestickChart";\r
\r
const CANDLES = [\r
  { label: "12/1", open: 51200, high: 52400, low: 50800, close: 52100 },\r
  { label: "12/2", open: 52100, high: 52600, low: 51300, close: 51500 },\r
  { label: "12/3", open: 51500, high: 53200, low: 51400, close: 53000 },\r
  { label: "12/4", open: 53000, high: 53800, low: 52500, close: 52700 },\r
  { label: "12/7", open: 52700, high: 54500, low: 52600, close: 54200 },\r
  { label: "12/8", open: 54200, high: 54400, low: 53100, close: 53300 },\r
  { label: "12/9", open: 53300, high: 53600, low: 52200, close: 52400 },\r
  { label: "12/10", open: 52400, high: 53900, low: 52300, close: 53700 },\r
  { label: "12/11", open: 53700, high: 55200, low: 53500, close: 55000 },\r
  { label: "12/14", open: 55000, high: 55600, low: 54300, close: 54600 },\r
];\r
\r
export function CandlestickChartDemo() {\r
  const [global, setGlobal] = useState(false);\r
  return (\r
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-4">\r
      <CandlestickChart\r
        candles={CANDLES}\r
        colors={global ? "global" : "kr"}\r
        labels={{\r
          title: "한강전자 일봉",\r
          keyboardHint: "좌우 화살표로 날짜 보기",\r
          rise: "상승",\r
          fall: "하락",\r
          open: "시가",\r
          high: "고가",\r
          low: "저가",\r
          close: "종가",\r
          table: "표로 보기",\r
        }}\r
      />\r
      <label className="flex items-center gap-2 text-xs text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={global}\r
          onChange={(event) => setGlobal(event.target.checked)}\r
        />\r
        해외 색 기준 (상승 초록)\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};