var e=`import { useRef, type ReactNode } from "react";\r
\r
const POP: Keyframe[] = [\r
  { transform: "scale(1)" },\r
  { transform: "scale(0.85)", offset: 0.3 },\r
  { transform: "scale(1.12)", offset: 0.7 },\r
  { transform: "scale(1)" },\r
];\r
\r
export interface MicroToggleProps {\r
  readonly pressed: boolean;\r
  readonly onPressedChange: (pressed: boolean) => void;\r
  readonly label: string;\r
  readonly pressedLabel: string;\r
  readonly icon: (pressed: boolean) => ReactNode;\r
}\r
\r
/**\r
 * Toggle that answers a press with a small, quick reaction: the icon squeezes and pops\r
 * while it fills in, and the label changes. The pop is skipped for reduced motion; the\r
 * filled icon and the new label still show the result.\r
 */\r
export function MicroToggle({\r
  pressed,\r
  onPressedChange,\r
  label,\r
  pressedLabel,\r
  icon,\r
}: MicroToggleProps) {\r
  const iconRef = useRef<HTMLSpanElement>(null);\r
\r
  function toggle() {\r
    const next = !pressed;\r
    onPressedChange(next);\r
    if (next && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {\r
      iconRef.current?.animate?.(POP, { duration: 320, easing: "ease-out" });\r
    }\r
  }\r
\r
  return (\r
    <button\r
      type="button"\r
      aria-pressed={pressed}\r
      onClick={toggle}\r
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-50 active:bg-slate-100 aria-pressed:border-slate-900 aria-pressed:text-slate-900"\r
    >\r
      <span ref={iconRef} aria-hidden="true" className="inline-flex">\r
        {icon(pressed)}\r
      </span>\r
      {pressed ? pressedLabel : label}\r
    </button>\r
  );\r
}\r
`;export{e as default};