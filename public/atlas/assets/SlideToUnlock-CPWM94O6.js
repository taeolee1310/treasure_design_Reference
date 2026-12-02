var e=`import { useId, useRef, useState } from "react";\r
\r
const KNOB = 48;\r
\r
export interface SlideToUnlockProps {\r
  readonly label: string;\r
  readonly onUnlock: () => void;\r
  /** Text inside the track, e.g. "밀어서 잠금 해제". */\r
  readonly hint?: string;\r
}\r
\r
/**\r
 * Track with a knob that has to be slid all the way to confirm, as on early phone lock\r
 * screens. It is a native range input underneath, so arrow keys and End work too; letting\r
 * go before the end slides the knob back. A press on the bare track is ignored, so the\r
 * value cannot jump to the end without the slide.\r
 */\r
export function SlideToUnlock({ label, onUnlock, hint = "밀어서 잠금 해제" }: SlideToUnlockProps) {\r
  const id = useId();\r
  const [value, setValue] = useState(0);\r
  // "knob" while a pointer drags the knob, "track" when it pressed elsewhere, null for keys.\r
  const pointerRef = useRef<"knob" | "track" | null>(null);\r
\r
  function change(next: number) {\r
    if (pointerRef.current === "track") return;\r
    if (next >= 100) {\r
      pointerRef.current = null;\r
      setValue(0);\r
      onUnlock();\r
    } else {\r
      setValue(next);\r
    }\r
  }\r
\r
  function release() {\r
    pointerRef.current = null;\r
    setValue(0);\r
  }\r
\r
  return (\r
    <div className="relative h-12 w-64 overflow-hidden rounded-full bg-slate-800">\r
      <span\r
        aria-hidden="true"\r
        className="absolute inset-0 grid place-items-center pl-10 text-sm text-white/70"\r
        style={{ opacity: 1 - value / 80 }}\r
      >\r
        {hint}\r
      </span>\r
      <span\r
        aria-hidden="true"\r
        className={\`absolute top-1 left-1 grid size-10 place-items-center rounded-full bg-white text-slate-800 shadow \${value === 0 ? "transition-transform duration-300 motion-reduce:transition-none" : ""}\`}\r
        style={{ transform: \`translateX(\${(value / 100) * (256 - KNOB)}px)\` }}\r
      >\r
        →\r
      </span>\r
      <label htmlFor={id} className="sr-only">\r
        {label}\r
      </label>\r
      <input\r
        id={id}\r
        type="range"\r
        min={0}\r
        max={100}\r
        value={value}\r
        aria-valuetext={value >= 100 ? "해제" : \`\${value}%\`}\r
        onPointerDown={(event) => {\r
          const x = event.clientX - event.currentTarget.getBoundingClientRect().left;\r
          pointerRef.current = x <= KNOB ? "knob" : "track";\r
        }}\r
        onChange={(event) => change(Number(event.target.value))}\r
        onPointerUp={release}\r
        onPointerCancel={release}\r
        onBlur={() => setValue(0)}\r
        className="peer absolute inset-0 size-full cursor-grab opacity-0"\r
      />\r
      <span\r
        aria-hidden="true"\r
        className="pointer-events-none absolute inset-0 rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-blue-400"\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};