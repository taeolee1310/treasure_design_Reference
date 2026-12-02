var e=`import { useId, useState, type ReactNode } from "react";\r
\r
export interface BeforeAfterSliderProps {\r
  readonly before: ReactNode;\r
  readonly after: ReactNode;\r
  readonly beforeLabel?: string;\r
  readonly afterLabel?: string;\r
  /** Name of the range input, e.g. "보정 전후 비교". */\r
  readonly label: string;\r
  readonly initial?: number;\r
}\r
\r
/**\r
 * Two pictures stacked, with a handle that reveals more of one or the other. The handle\r
 * is a native range input laid over the picture, so it works by dragging, by clicking\r
 * anywhere, and with arrow keys; aria-valuetext says how much of each side is shown.\r
 */\r
export function BeforeAfterSlider({\r
  before,\r
  after,\r
  beforeLabel = "전",\r
  afterLabel = "후",\r
  label,\r
  initial = 50,\r
}: BeforeAfterSliderProps) {\r
  const id = useId();\r
  const [position, setPosition] = useState(initial);\r
\r
  return (\r
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl select-none">\r
      <div aria-hidden="true" className="absolute inset-0">\r
        {after}\r
      </div>\r
      <div\r
        aria-hidden="true"\r
        className="absolute inset-0"\r
        style={{ clipPath: \`inset(0 \${100 - position}% 0 0)\` }}\r
      >\r
        {before}\r
      </div>\r
      <span\r
        aria-hidden="true"\r
        className="pointer-events-none absolute top-2 left-2 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white"\r
      >\r
        {beforeLabel}\r
      </span>\r
      <span\r
        aria-hidden="true"\r
        className="pointer-events-none absolute top-2 right-2 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white"\r
      >\r
        {afterLabel}\r
      </span>\r
      <span\r
        aria-hidden="true"\r
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow"\r
        style={{ left: \`\${position}%\` }}\r
      >\r
        <span className="absolute top-1/2 left-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xs text-slate-700 shadow">\r
          ‹›\r
        </span>\r
      </span>\r
      <label htmlFor={id} className="sr-only">\r
        {label}\r
      </label>\r
      <input\r
        id={id}\r
        type="range"\r
        min={0}\r
        max={100}\r
        value={position}\r
        aria-valuetext={\`\${beforeLabel} \${position}%, \${afterLabel} \${100 - position}%\`}\r
        onChange={(event) => setPosition(Number(event.target.value))}\r
        className="peer absolute inset-0 size-full cursor-ew-resize opacity-0"\r
      />\r
      <span\r
        aria-hidden="true"\r
        className="pointer-events-none absolute inset-0 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-inset"\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};