var e=`import { useEffect, useEffectEvent, useRef } from "react";\r
\r
export interface EasingCurve {\r
  readonly label: string;\r
  /** Any CSS easing: linear, ease-in, cubic-bezier(...). */\r
  readonly easing: string;\r
}\r
\r
export interface EasingCompareProps {\r
  readonly curves: readonly EasingCurve[];\r
  /** Increase it to play all tracks again from the start. */\r
  readonly runKey: number;\r
  readonly duration?: number;\r
}\r
\r
/**\r
 * Tracks that move a dot across with different easing curves at the same duration, so\r
 * the difference is only in how the speed changes. Reduced motion jumps to the end.\r
 */\r
export function EasingCompare({ curves, runKey, duration = 1200 }: EasingCompareProps) {\r
  const dots = useRef<(HTMLSpanElement | null)[]>([]);\r
\r
  const run = useEffectEvent(() => {\r
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
    curves.forEach((curve, index) => {\r
      dots.current[index]?.animate?.([{ left: "0%" }, { left: "calc(100% - 1rem)" }], {\r
        duration: reduce ? 0 : duration,\r
        easing: curve.easing,\r
        fill: "forwards",\r
      });\r
    });\r
  });\r
\r
  useEffect(() => {\r
    if (runKey > 0) run();\r
  }, [runKey]);\r
\r
  return (\r
    <ul className="grid gap-3">\r
      {curves.map((curve, index) => (\r
        <li key={curve.label} className="grid gap-1">\r
          <span className="flex justify-between text-xs text-slate-600">\r
            <span>{curve.label}</span>\r
            <code className="text-slate-400">{curve.easing}</code>\r
          </span>\r
          <span className="relative block h-4 rounded-full bg-slate-100">\r
            <span\r
              ref={(element) => {\r
                dots.current[index] = element;\r
              }}\r
              className="absolute top-0 left-0 size-4 rounded-full bg-blue-600"\r
            />\r
          </span>\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
`;export{e as default};