var e=`import { useEffect, useEffectEvent, useRef } from "react";\r
\r
const COLORS = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6"];\r
\r
export interface ConfettiProps {\r
  /** Increase it to burst again; 0 never bursts. */\r
  readonly trigger: number;\r
  readonly pieces?: number;\r
}\r
\r
/**\r
 * One short burst of paper pieces from the middle of its box, for a goal reached. It is\r
 * decoration only (aria-hidden), runs once per trigger, and is skipped for reduced\r
 * motion; announce the achievement in text next to it.\r
 */\r
export function Confetti({ trigger, pieces = 24 }: ConfettiProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
\r
  const burst = useEffectEvent(() => {\r
    const box = ref.current;\r
    if (!box || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;\r
    box.replaceChildren();\r
    for (let index = 0; index < pieces; index++) {\r
      const piece = document.createElement("span");\r
      const angle = (index / pieces) * Math.PI * 2;\r
      const distance = 60 + (index % 5) * 14;\r
      piece.style.cssText = \`position:absolute;left:50%;top:45%;width:6px;height:10px;border-radius:1px;background:\${COLORS[index % COLORS.length]}\`;\r
      box.append(piece);\r
      piece.animate?.(\r
        [\r
          { transform: "translate(-50%, -50%) rotate(0deg)", opacity: 1 },\r
          {\r
            transform: \`translate(\${Math.cos(angle) * distance}px, \${Math.sin(angle) * distance - 20}px) rotate(\${index * 47}deg)\`,\r
            opacity: 1,\r
            offset: 0.6,\r
          },\r
          {\r
            transform: \`translate(\${Math.cos(angle) * distance}px, \${Math.sin(angle) * distance + 50}px) rotate(\${index * 90}deg)\`,\r
            opacity: 0,\r
          },\r
        ],\r
        { duration: 1200, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)", fill: "forwards" },\r
      );\r
    }\r
  });\r
\r
  useEffect(() => {\r
    if (trigger > 0) burst();\r
  }, [trigger]);\r
\r
  return (\r
    <div\r
      ref={ref}\r
      aria-hidden="true"\r
      className="pointer-events-none absolute inset-0 overflow-hidden"\r
    />\r
  );\r
}\r
`;export{e as default};