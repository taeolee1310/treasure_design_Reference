var e=`import { useEffect, useId, useRef, type KeyboardEvent } from "react";\r
\r
const ITEM_HEIGHT = 36;\r
const VISIBLE = 5;\r
\r
export interface WheelColumnProps {\r
  readonly label: string;\r
  readonly options: readonly string[];\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
}\r
\r
/**\r
 * One scrolling column of a wheel picker. Scrolling snaps to an item (CSS scroll snap)\r
 * and the item in the middle becomes the value. It is a listbox, so ↑/↓ also change the\r
 * value and screen readers hear the current option.\r
 */\r
export function WheelColumn({ label, options, value, onChange }: WheelColumnProps) {\r
  const id = useId();\r
  const listRef = useRef<HTMLUListElement>(null);\r
  const timerRef = useRef(0);\r
  const index = Math.max(0, options.indexOf(value));\r
\r
  useEffect(() => {\r
    const list = listRef.current;\r
    if (list && Math.round(list.scrollTop / ITEM_HEIGHT) !== index)\r
      list.scrollTop = index * ITEM_HEIGHT;\r
  }, [index]);\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function handleScroll() {\r
    window.clearTimeout(timerRef.current);\r
    // Wait for the snap to settle before reading the value.\r
    timerRef.current = window.setTimeout(() => {\r
      const list = listRef.current;\r
      if (!list) return;\r
      const next =\r
        options[\r
          Math.min(options.length - 1, Math.max(0, Math.round(list.scrollTop / ITEM_HEIGHT)))\r
        ];\r
      if (next !== undefined && next !== value) onChange(next);\r
    }, 120);\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {\r
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;\r
    event.preventDefault();\r
    const next =\r
      options[\r
        Math.min(options.length - 1, Math.max(0, index + (event.key === "ArrowDown" ? 1 : -1)))\r
      ];\r
    if (next !== undefined) onChange(next);\r
  }\r
\r
  return (\r
    <ul\r
      ref={listRef}\r
      role="listbox"\r
      tabIndex={0}\r
      aria-label={label}\r
      aria-activedescendant={\`\${id}-\${index}\`}\r
      onScroll={handleScroll}\r
      onKeyDown={handleKeyDown}\r
      className="relative snap-y snap-mandatory overflow-y-scroll [scrollbar-width:none] focus:outline-none focus-visible:bg-blue-50/40 [&::-webkit-scrollbar]:hidden"\r
      style={{ height: ITEM_HEIGHT * VISIBLE, paddingBlock: ITEM_HEIGHT * Math.floor(VISIBLE / 2) }}\r
    >\r
      {options.map((option, optionIndex) => (\r
        <li\r
          key={option}\r
          id={\`\${id}-\${optionIndex}\`}\r
          role="option"\r
          aria-selected={optionIndex === index}\r
          onClick={() => onChange(option)}\r
          className="grid snap-center place-items-center text-base text-slate-400 tabular-nums aria-selected:font-semibold aria-selected:text-slate-900"\r
          style={{ height: ITEM_HEIGHT }}\r
        >\r
          {option}\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
\r
export interface WheelPickerProps {\r
  readonly label: string;\r
  readonly columns: readonly WheelColumnProps[];\r
}\r
\r
/** Columns side by side with a band marking the chosen row, like the iOS time picker. */\r
export function WheelPicker({ label, columns }: WheelPickerProps) {\r
  return (\r
    <div\r
      role="group"\r
      aria-label={label}\r
      className="relative flex rounded-2xl bg-white px-3 shadow-sm ring-1 ring-slate-200"\r
    >\r
      <span\r
        aria-hidden="true"\r
        className="pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 rounded-lg bg-slate-100"\r
        style={{ height: ITEM_HEIGHT }}\r
      />\r
      <span\r
        aria-hidden="true"\r
        className="pointer-events-none absolute inset-x-0 top-0 h-16 rounded-t-2xl bg-gradient-to-b from-white to-white/0"\r
      />\r
      <span\r
        aria-hidden="true"\r
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-2xl bg-gradient-to-t from-white to-white/0"\r
      />\r
      {columns.map((column) => (\r
        <div key={column.label} className="relative w-16">\r
          <WheelColumn {...column} />\r
        </div>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};