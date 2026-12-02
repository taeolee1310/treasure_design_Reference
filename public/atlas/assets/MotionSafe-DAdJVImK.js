var e=`import { useEffect, useEffectEvent, useRef, useSyncExternalStore, type ReactNode } from "react";\r
\r
const QUERY = "(prefers-reduced-motion: reduce)";\r
\r
function subscribe(onChange: () => void) {\r
  const media = window.matchMedia?.(QUERY);\r
  media?.addEventListener("change", onChange);\r
  return () => media?.removeEventListener("change", onChange);\r
}\r
\r
/** True when the person turned on "reduce motion" in their system settings. */\r
export function usePrefersReducedMotion() {\r
  return useSyncExternalStore(\r
    subscribe,\r
    () => window.matchMedia?.(QUERY).matches ?? false,\r
    () => false,\r
  );\r
}\r
\r
const CALM: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];\r
\r
export interface MotionSafeProps {\r
  readonly children: ReactNode;\r
  /** Entrance played normally, e.g. a slide with a small overshoot. */\r
  readonly full: Keyframe[];\r
  /** Entrance played when motion is reduced; a short fade by default, never movement. */\r
  readonly reduced?: Keyframe[];\r
  readonly duration?: number;\r
  /** Overrides the system setting (for previews and tests). */\r
  readonly forceReduced?: boolean;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Plays an entrance once on mount, swapping big movement for a short fade when the\r
 * person asked for less motion. The content and its meaning stay the same either way.\r
 */\r
export function MotionSafe({\r
  children,\r
  full,\r
  reduced = CALM,\r
  duration = 420,\r
  forceReduced,\r
  className,\r
}: MotionSafeProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const systemReduced = usePrefersReducedMotion();\r
  const reduce = forceReduced ?? systemReduced;\r
\r
  const play = useEffectEvent(() => {\r
    ref.current?.animate?.(reduce ? reduced : full, {\r
      duration: reduce ? 160 : duration,\r
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",\r
    });\r
  });\r
\r
  useEffect(() => play(), []);\r
\r
  return (\r
    <div ref={ref} className={className}>\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};