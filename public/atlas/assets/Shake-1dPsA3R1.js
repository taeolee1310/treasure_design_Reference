var e=`import { useEffect, useEffectEvent, useRef, type ReactNode } from "react";\r
\r
const SHAKE: Keyframe[] = [\r
  { transform: "translateX(0)" },\r
  { transform: "translateX(-8px)" },\r
  { transform: "translateX(7px)" },\r
  { transform: "translateX(-5px)" },\r
  { transform: "translateX(3px)" },\r
  { transform: "translateX(0)" },\r
];\r
\r
export interface ShakeProps {\r
  /** Increase it on every failed attempt; 0 never shakes. */\r
  readonly trigger: number;\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Shakes its content sideways once per failed attempt, like a head saying no. The shake\r
 * only adds emphasis: the error text and the invalid state must still be there, and\r
 * reduced motion skips the shake.\r
 */\r
export function Shake({ trigger, children }: ShakeProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
\r
  const shake = useEffectEvent(() => {\r
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;\r
    ref.current?.animate?.(SHAKE, { duration: 360, easing: "ease-in-out" });\r
  });\r
\r
  useEffect(() => {\r
    if (trigger > 0) shake();\r
  }, [trigger]);\r
\r
  return <div ref={ref}>{children}</div>;\r
}\r
`;export{e as default};