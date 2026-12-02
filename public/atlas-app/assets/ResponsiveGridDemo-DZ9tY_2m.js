var e=`import { useState } from "react";\r
\r
import { ResponsiveGrid } from "@/shared/ui/patterns/responsive-grid/ResponsiveGrid";\r
\r
const ITEMS = ["커피", "차", "주스", "케이크", "쿠키", "샌드위치"] as const;\r
\r
export function ResponsiveGridDemo() {\r
  const [width, setWidth] = useState(360);\r
\r
  return (\r
    <div className="space-y-3">\r
      <label className="flex items-center justify-center gap-2 text-xs text-slate-600">\r
        화면 폭\r
        <input\r
          type="range"\r
          min={200}\r
          max={440}\r
          step={20}\r
          value={width}\r
          onChange={(event) => setWidth(Number(event.target.value))}\r
        />\r
        <span className="w-12 tabular-nums">{width}px</span>\r
      </label>\r
      <div className="mx-auto rounded-xl border border-slate-200 bg-white p-2" style={{ width }}>\r
        <ResponsiveGrid label="메뉴" minColumn={96}>\r
          {ITEMS.map((item) => (\r
            <li\r
              key={item}\r
              className="grid h-14 place-items-center rounded-lg bg-slate-100 text-sm text-slate-700"\r
            >\r
              {item}\r
            </li>\r
          ))}\r
        </ResponsiveGrid>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};