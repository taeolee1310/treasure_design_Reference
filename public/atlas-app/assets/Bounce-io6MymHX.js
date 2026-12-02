var e=`import { useEffect, useEffectEvent, useRef, type ReactNode } from "react";\r
\r
const BOUNCE: Keyframe[] = [\r
  { transform: "translateY(0)", easing: "cubic-bezier(0.3, 0, 0.6, 1)" },\r
  { transform: "translateY(-14px)", offset: 0.3, easing: "cubic-bezier(0.4, 0, 1, 1)" },\r
  { transform: "translateY(0)", offset: 0.55, easing: "cubic-bezier(0, 0, 0.6, 1)" },\r
  { transform: "translateY(-5px)", offset: 0.72, easing: "cubic-bezier(0.4, 0, 1, 1)" },\r
  { transform: "translateY(0)", offset: 0.86 },\r
  { transform: "translateY(-1px)", offset: 0.93 },\r
  { transform: "translateY(0)" },\r
];\r
\r
export interface BounceProps {\r
  /** Increase it to bounce again; 0 never bounces. */\r
  readonly trigger: number;\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Hops its content up and lets it land with two smaller hops, like a ball hitting the\r
 * floor, to point at something that just changed (a cart that received an item).\r
 * Reduced motion skips it.\r
 */\r
export function Bounce({ trigger, children }: BounceProps) {\r
  const ref = useRef<HTMLSpanElement>(null);\r
\r
  const bounce = useEffectEvent(() => {\r
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;\r
    ref.current?.animate?.(BOUNCE, { duration: 700 });\r
  });\r
\r
  useEffect(() => {\r
    if (trigger > 0) bounce();\r
  }, [trigger]);\r
\r
  return (\r
    <span ref={ref} className="inline-flex">\r
      {children}\r
    </span>\r
  );\r
}\r
`;export{e as default};