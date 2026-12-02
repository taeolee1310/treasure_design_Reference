var e=`export interface PageIndicatorProps {\r
  readonly count: number;\r
  readonly current: number;\r
  /** Make the dots buttons that jump to a page. */\r
  readonly onSelect?: (index: number) => void;\r
  readonly pageLabel?: (index: number, count: number) => string;\r
}\r
\r
/**\r
 * Dots showing which page of a short sequence is shown (onboarding, carousel). The current\r
 * dot is wider, not only darker. With onSelect the dots are buttons; without it the\r
 * position is given as text for screen readers ("2 / 4").\r
 */\r
export function PageIndicator({\r
  count,\r
  current,\r
  onSelect,\r
  pageLabel = (index, total) => \`\${index + 1} / \${total}\`,\r
}: PageIndicatorProps) {\r
  const dots = Array.from({ length: count }, (_, index) => index);\r
  const dotClass = (index: number) =>\r
    \`block h-2 rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none \${index === current ? "w-5 bg-slate-900" : "w-2 bg-slate-300"}\`;\r
\r
  if (!onSelect) {\r
    return (\r
      <span className="flex items-center gap-1.5">\r
        <span className="sr-only">{pageLabel(current, count)}</span>\r
        {dots.map((index) => (\r
          <span key={index} aria-hidden="true" className={dotClass(index)} />\r
        ))}\r
      </span>\r
    );\r
  }\r
\r
  return (\r
    <span className="flex items-center gap-1">\r
      {dots.map((index) => (\r
        <button\r
          key={index}\r
          type="button"\r
          aria-label={pageLabel(index, count)}\r
          aria-current={index === current ? "true" : undefined}\r
          onClick={() => onSelect(index)}\r
          className="grid h-6 place-items-center rounded-full px-0.5 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          <span className={dotClass(index)} />\r
        </button>\r
      ))}\r
    </span>\r
  );\r
}\r
`;export{e as default};