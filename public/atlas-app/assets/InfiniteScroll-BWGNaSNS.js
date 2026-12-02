var e=`import { useEffect, useRef, type ReactNode } from "react";\r
\r
export interface InfiniteScrollProps {\r
  readonly children: ReactNode;\r
  readonly hasMore: boolean;\r
  readonly loading: boolean;\r
  readonly onLoadMore: () => void;\r
  /** Accessible name of the scroll area. */\r
  readonly label: string;\r
  /** Start loading this many px before the end. */\r
  readonly threshold?: number;\r
  readonly height?: number;\r
  readonly loadingText?: string;\r
  readonly endText?: string;\r
  readonly moreLabel?: string;\r
}\r
\r
/**\r
 * Scroll area that loads the next page as the reader nears the end. A button with the\r
 * same action stays at the bottom for keyboard users and for when automatic loading\r
 * does not fire. Loading and the end of the list are announced in a status region.\r
 */\r
export function InfiniteScroll({\r
  children,\r
  hasMore,\r
  loading,\r
  onLoadMore,\r
  label,\r
  threshold = 120,\r
  height = 280,\r
  loadingText = "더 불러오는 중",\r
  endText = "마지막 항목이에요",\r
  moreLabel = "더 불러오기",\r
}: InfiniteScrollProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
\r
  function check() {\r
    const element = ref.current;\r
    if (!element || loading || !hasMore) return;\r
    if (element.scrollTop + element.clientHeight >= element.scrollHeight - threshold) onLoadMore();\r
  }\r
\r
  // A short first page may not fill the area; load until it scrolls.\r
  useEffect(check);\r
\r
  return (\r
    <div\r
      ref={ref}\r
      role="region"\r
      aria-label={label}\r
      tabIndex={0}\r
      onScroll={check}\r
      className="overflow-y-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"\r
      style={{ height }}\r
    >\r
      {children}\r
      <div className="p-3 text-center text-xs text-slate-500">\r
        <p role="status">{loading ? loadingText : hasMore ? "" : endText}</p>\r
        {hasMore && !loading ? (\r
          <button\r
            type="button"\r
            onClick={onLoadMore}\r
            className="mt-1 rounded-md px-2 py-1 underline underline-offset-2 hover:bg-slate-100"\r
          >\r
            {moreLabel}\r
          </button>\r
        ) : null}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};