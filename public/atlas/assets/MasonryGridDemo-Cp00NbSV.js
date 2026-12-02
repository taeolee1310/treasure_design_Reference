var e=`import { useState } from "react";\r
\r
import { MasonryGrid } from "@/shared/ui/patterns/masonry-grid/MasonryGrid";\r
\r
const PINS = [\r
  { title: "거실 식물 배치", height: "h-24", tone: "bg-emerald-200" },\r
  { title: "작은 주방 수납", height: "h-16", tone: "bg-amber-200" },\r
  { title: "침실 조명", height: "h-20", tone: "bg-indigo-200" },\r
  { title: "현관 꾸미기", height: "h-28", tone: "bg-rose-200" },\r
  { title: "책상 정리", height: "h-14", tone: "bg-sky-200" },\r
  { title: "욕실 타일", height: "h-20", tone: "bg-slate-200" },\r
] as const;\r
\r
export function MasonryGridDemo() {\r
  const [columns, setColumns] = useState(3);\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-2">\r
      <div role="group" aria-label="열 수" className="flex justify-end gap-1 text-xs">\r
        {[2, 3].map((count) => (\r
          <button\r
            key={count}\r
            type="button"\r
            aria-pressed={columns === count}\r
            onClick={() => setColumns(count)}\r
            className="rounded-md border border-slate-300 px-2 py-1 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
          >\r
            {count}열\r
          </button>\r
        ))}\r
      </div>\r
      <MasonryGrid label="인테리어 아이디어" columns={columns}>\r
        {PINS.map((pin) => (\r
          <li\r
            key={pin.title}\r
            className="overflow-hidden rounded-lg border border-slate-200 bg-white"\r
          >\r
            <div aria-hidden="true" className={\`\${pin.height} \${pin.tone}\`} />\r
            <p className="px-2 py-1.5 text-xs text-slate-700">{pin.title}</p>\r
          </li>\r
        ))}\r
      </MasonryGrid>\r
    </div>\r
  );\r
}\r
`;export{e as default};