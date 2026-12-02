var e=`export type PageItem = number | "ellipsis-start" | "ellipsis-end";\r
\r
/**\r
 * Computes which page buttons to show: first, last, the current page with\r
 * \`siblingCount\` neighbours on each side, and ellipses for the gaps.\r
 */\r
export function getPageItems(page: number, totalPages: number, siblingCount = 1): PageItem[] {\r
  // first + last + current + siblings + two ellipses\r
  const maxVisible = siblingCount * 2 + 5;\r
  if (totalPages <= maxVisible) {\r
    return Array.from({ length: totalPages }, (_, index) => index + 1);\r
  }\r
\r
  const start = Math.max(page - siblingCount, 2);\r
  const end = Math.min(page + siblingCount, totalPages - 1);\r
  const showStartEllipsis = start > 3;\r
  const showEndEllipsis = end < totalPages - 2;\r
\r
  if (!showStartEllipsis) {\r
    const head = Array.from({ length: maxVisible - 2 }, (_, index) => index + 1);\r
    return [...head, "ellipsis-end", totalPages];\r
  }\r
  if (!showEndEllipsis) {\r
    const tailLength = maxVisible - 2;\r
    const tail = Array.from(\r
      { length: tailLength },\r
      (_, index) => totalPages - tailLength + 1 + index,\r
    );\r
    return [1, "ellipsis-start", ...tail];\r
  }\r
  const middle = Array.from({ length: end - start + 1 }, (_, index) => start + index);\r
  return [1, "ellipsis-start", ...middle, "ellipsis-end", totalPages];\r
}\r
\r
export interface PaginationProps {\r
  /** 1-based current page. */\r
  readonly page: number;\r
  readonly totalPages: number;\r
  readonly onPageChange: (page: number) => void;\r
  readonly siblingCount?: number;\r
  readonly label?: string;\r
  readonly previousLabel?: string;\r
  readonly nextLabel?: string;\r
  /** Accessible name of each page button. */\r
  readonly pageLabel?: (page: number) => string;\r
}\r
\r
const itemBase = "grid h-9 min-w-9 place-items-center rounded-lg px-2 text-sm font-medium";\r
\r
/** Page navigation with previous/next buttons and a condensed list of page numbers. */\r
export function Pagination({\r
  page,\r
  totalPages,\r
  onPageChange,\r
  siblingCount = 1,\r
  label = "Pagination",\r
  previousLabel = "Previous page",\r
  nextLabel = "Next page",\r
  pageLabel = (value) => \`Page \${value}\`,\r
}: PaginationProps) {\r
  const items = getPageItems(page, totalPages, siblingCount);\r
\r
  return (\r
    <nav aria-label={label}>\r
      <ul className="flex flex-wrap items-center gap-1">\r
        <li>\r
          <button\r
            type="button"\r
            aria-label={previousLabel}\r
            disabled={page <= 1}\r
            onClick={() => onPageChange(page - 1)}\r
            className={\`\${itemBase} text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent\`}\r
          >\r
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4">\r
              <path d="M12.7 5.3a1 1 0 0 1 0 1.4L9.4 10l3.3 3.3a1 1 0 0 1-1.4 1.4l-4-4a1 1 0 0 1 0-1.4l4-4a1 1 0 0 1 1.4 0Z" />\r
            </svg>\r
          </button>\r
        </li>\r
        {items.map((item) =>\r
          typeof item === "number" ? (\r
            <li key={item}>\r
              <button\r
                type="button"\r
                aria-label={pageLabel(item)}\r
                aria-current={item === page ? "page" : undefined}\r
                onClick={() => onPageChange(item)}\r
                className={\`\${itemBase} text-slate-700 hover:bg-slate-100 aria-[current=page]:bg-slate-900 aria-[current=page]:text-white\`}\r
              >\r
                {item}\r
              </button>\r
            </li>\r
          ) : (\r
            <li key={item} aria-hidden="true" className={\`\${itemBase} text-slate-400\`}>\r
              …\r
            </li>\r
          ),\r
        )}\r
        <li>\r
          <button\r
            type="button"\r
            aria-label={nextLabel}\r
            disabled={page >= totalPages}\r
            onClick={() => onPageChange(page + 1)}\r
            className={\`\${itemBase} text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent\`}\r
          >\r
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4">\r
              <path d="M7.3 5.3a1 1 0 0 1 1.4 0l4 4a1 1 0 0 1 0 1.4l-4 4a1 1 0 0 1-1.4-1.4l3.3-3.3-3.3-3.3a1 1 0 0 1 0-1.4Z" />\r
            </svg>\r
          </button>\r
        </li>\r
      </ul>\r
    </nav>\r
  );\r
}\r
`;export{e as default};