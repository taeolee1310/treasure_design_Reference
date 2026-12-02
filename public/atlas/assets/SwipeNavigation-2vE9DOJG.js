var e=`import { useRef, useState, type ReactNode } from "react";\r
\r
export interface SwipePage {\r
  readonly id: string;\r
  readonly title: string;\r
  readonly content: ReactNode;\r
}\r
\r
export interface SwipeNavigationProps {\r
  readonly label: string;\r
  readonly pages: readonly SwipePage[];\r
  readonly prevLabel?: string;\r
  readonly nextLabel?: string;\r
}\r
\r
/**\r
 * Screens side by side that a horizontal swipe moves between (CSS scroll snap), with\r
 * previous/next buttons and the page title as text for anyone not swiping. The visible\r
 * page is tracked from the scroll position.\r
 */\r
export function SwipeNavigation({\r
  label,\r
  pages,\r
  prevLabel = "이전",\r
  nextLabel = "다음",\r
}: SwipeNavigationProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const [index, setIndex] = useState(0);\r
\r
  function go(next: number) {\r
    const element = ref.current;\r
    const target = Math.max(0, Math.min(pages.length - 1, next));\r
    setIndex(target);\r
    if (!element) return;\r
    const left = target * element.clientWidth;\r
    if (element.scrollTo) element.scrollTo({ left, behavior: "smooth" });\r
    else element.scrollLeft = left;\r
  }\r
\r
  return (\r
    <section\r
      aria-label={label}\r
      className="overflow-hidden rounded-xl border border-slate-200 bg-white"\r
    >\r
      <div className="flex items-center justify-between border-b border-slate-100 px-2 py-1.5">\r
        <button\r
          type="button"\r
          disabled={index === 0}\r
          onClick={() => go(index - 1)}\r
          className="rounded-md px-2 py-1 text-sm disabled:opacity-30"\r
        >\r
          <span aria-hidden="true">‹ </span>\r
          {prevLabel}\r
        </button>\r
        <h3 aria-live="polite" className="text-sm font-semibold text-slate-900">\r
          {pages[index]?.title}\r
        </h3>\r
        <button\r
          type="button"\r
          disabled={index === pages.length - 1}\r
          onClick={() => go(index + 1)}\r
          className="rounded-md px-2 py-1 text-sm disabled:opacity-30"\r
        >\r
          {nextLabel}\r
          <span aria-hidden="true"> ›</span>\r
        </button>\r
      </div>\r
      <div\r
        ref={ref}\r
        onScroll={(event) => {\r
          const element = event.currentTarget;\r
          if (element.clientWidth) setIndex(Math.round(element.scrollLeft / element.clientWidth));\r
        }}\r
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"\r
      >\r
        {pages.map((page, pageIndex) => (\r
          <div\r
            key={page.id}\r
            className="w-full shrink-0 snap-start"\r
            aria-hidden={pageIndex !== index}\r
            inert={pageIndex !== index}\r
          >\r
            {page.content}\r
          </div>\r
        ))}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};