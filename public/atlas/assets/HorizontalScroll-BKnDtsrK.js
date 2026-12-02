var e=`import { useEffect, useRef, useState, type ReactNode } from "react";\r
\r
export interface HorizontalScrollProps {\r
  readonly label: string;\r
  readonly children: ReactNode;\r
  readonly prevLabel?: string;\r
  readonly nextLabel?: string;\r
}\r
\r
/**\r
 * Row of cards that scrolls sideways with snap points, plus previous/next buttons that\r
 * move one view at a time and turn off at either end. The row itself is a focusable,\r
 * named region, so arrow keys scroll it; on touch screens people just swipe.\r
 */\r
export function HorizontalScroll({\r
  label,\r
  children,\r
  prevLabel = "이전 항목",\r
  nextLabel = "다음 항목",\r
}: HorizontalScrollProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const [edges, setEdges] = useState({ start: true, end: false });\r
\r
  function update() {\r
    const element = ref.current;\r
    if (!element) return;\r
    setEdges({\r
      start: element.scrollLeft <= 1,\r
      end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 1,\r
    });\r
  }\r
\r
  useEffect(update, []);\r
\r
  function page(direction: -1 | 1) {\r
    const element = ref.current;\r
    if (!element) return;\r
    const left = element.scrollLeft + direction * element.clientWidth * 0.8;\r
    if (element.scrollTo) element.scrollTo({ left, behavior: "smooth" });\r
    else element.scrollLeft = left;\r
    update();\r
  }\r
\r
  const buttonClass =\r
    "grid size-8 place-items-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none";\r
\r
  return (\r
    <div>\r
      <div className="mb-2 flex items-center justify-between">\r
        <h3 className="text-sm font-semibold text-slate-900">{label}</h3>\r
        <div className="flex gap-1.5">\r
          <button\r
            type="button"\r
            aria-label={prevLabel}\r
            disabled={edges.start}\r
            onClick={() => page(-1)}\r
            className={buttonClass}\r
          >\r
            <span aria-hidden="true">‹</span>\r
          </button>\r
          <button\r
            type="button"\r
            aria-label={nextLabel}\r
            disabled={edges.end}\r
            onClick={() => page(1)}\r
            className={buttonClass}\r
          >\r
            <span aria-hidden="true">›</span>\r
          </button>\r
        </div>\r
      </div>\r
      <div\r
        ref={ref}\r
        role="region"\r
        aria-label={label}\r
        tabIndex={0}\r
        onScroll={update}\r
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 motion-reduce:scroll-auto"\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};