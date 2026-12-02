var e=`import { useEffect, useRef, useState, type ReactNode } from "react";\r
\r
export interface SpringProps {\r
  /** Target value; the rendered value springs toward it. */\r
  readonly to: number;\r
  /** Higher pulls harder (faster). */\r
  readonly stiffness?: number;\r
  /** Higher settles sooner with less overshoot. */\r
  readonly damping?: number;\r
  readonly children: (value: number) => ReactNode;\r
}\r
\r
/**\r
 * Moves a value toward its target like a weight on a spring: it overshoots, swings back\r
 * and settles, and a new target mid-flight keeps the current speed. Reduced motion jumps\r
 * straight to the target.\r
 */\r
export function Spring({ to, stiffness = 180, damping = 12, children }: SpringProps) {\r
  const [value, setValue] = useState(to);\r
  const state = useRef({ x: to, v: 0 });\r
\r
  useEffect(() => {\r
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
    let frame = 0;\r
    let last = performance.now();\r
    const step = (now: number) => {\r
      const s = state.current;\r
      if (reduce) {\r
        s.x = to;\r
        s.v = 0;\r
        setValue(to);\r
        return;\r
      }\r
      const dt = Math.min(0.032, (now - last) / 1000);\r
      last = now;\r
      const force = -stiffness * (s.x - to) - damping * s.v;\r
      s.v += force * dt;\r
      s.x += s.v * dt;\r
      if (Math.abs(s.v) < 0.01 && Math.abs(s.x - to) < 0.01) {\r
        s.x = to;\r
        s.v = 0;\r
        setValue(to);\r
        return;\r
      }\r
      setValue(s.x);\r
      frame = requestAnimationFrame(step);\r
    };\r
    frame = requestAnimationFrame(step);\r
    return () => cancelAnimationFrame(frame);\r
  }, [to, stiffness, damping]);\r
\r
  return <>{children(value)}</>;\r
}\r
`;export{e as default};