var e=`import { useEffect, useEffectEvent, useRef, type ReactNode } from "react";\r
\r
export type PageTransitionKind = "push" | "fade" | "modal";\r
\r
export interface PageTransitionProps {\r
  /** Changes whenever a different screen is shown. */\r
  readonly screenKey: string;\r
  readonly kind: PageTransitionKind;\r
  /** "back" reverses a push, so returning feels like going back. */\r
  readonly direction?: "forward" | "back";\r
  readonly children: ReactNode;\r
}\r
\r
function frames(kind: PageTransitionKind, direction: "forward" | "back"): Keyframe[] {\r
  if (kind === "fade") return [{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }];\r
  if (kind === "modal") {\r
    return direction === "back"\r
      ? [\r
          { opacity: 0.6, transform: "scale(0.96)" },\r
          { opacity: 1, transform: "none" },\r
        ]\r
      : [{ transform: "translateY(100%)" }, { transform: "none" }];\r
  }\r
  return direction === "back"\r
    ? [\r
        { transform: "translateX(-30%)", opacity: 0.6 },\r
        { transform: "none", opacity: 1 },\r
      ]\r
    : [{ transform: "translateX(100%)" }, { transform: "none" }];\r
}\r
\r
/**\r
 * Animates the new screen in whenever \`screenKey\` changes: push slides from the side,\r
 * fade through dips to blank first, modal rises from the bottom. Focus moves to the new\r
 * screen, and reduced motion turns every kind into a short fade.\r
 */\r
export function PageTransition({\r
  screenKey,\r
  kind,\r
  direction = "forward",\r
  children,\r
}: PageTransitionProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const firstRef = useRef(true);\r
\r
  const enter = useEffectEvent(() => {\r
    const element = ref.current;\r
    if (!element) return;\r
    element.focus({ preventScroll: true });\r
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
    element.animate?.(reduce ? [{ opacity: 0 }, { opacity: 1 }] : frames(kind, direction), {\r
      duration: reduce ? 150 : 320,\r
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",\r
    });\r
  });\r
\r
  useEffect(() => {\r
    if (firstRef.current) {\r
      firstRef.current = false;\r
      return;\r
    }\r
    enter();\r
  }, [screenKey]);\r
\r
  return (\r
    <div ref={ref} tabIndex={-1} className="h-full outline-none">\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};