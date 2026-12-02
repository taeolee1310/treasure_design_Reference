var e=`import { useEffect, useRef, useState, type ReactNode } from "react";\r
\r
const HIDDEN = {\r
  "fade-up": "translate-y-6 opacity-0",\r
  "scale-in": "scale-90 opacity-0",\r
  fade: "opacity-0",\r
} as const;\r
\r
export interface RevealProps {\r
  readonly children: ReactNode;\r
  readonly variant?: keyof typeof HIDDEN;\r
  /** Delay in ms, for revealing siblings one after another. */\r
  readonly delay?: number;\r
}\r
\r
/**\r
 * Fades content in the first time it scrolls into view (IntersectionObserver). Content\r
 * is shown immediately where the observer is missing, and reduced motion shows it\r
 * without movement, so nothing stays hidden.\r
 */\r
export function Reveal({ children, variant = "fade-up", delay = 0 }: RevealProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");\r
\r
  useEffect(() => {\r
    const element = ref.current;\r
    if (!element || typeof IntersectionObserver === "undefined") return;\r
    const observer = new IntersectionObserver(\r
      ([entry]) => {\r
        if (entry?.isIntersecting) {\r
          setVisible(true);\r
          observer.disconnect();\r
        }\r
      },\r
      { threshold: 0.2 },\r
    );\r
    observer.observe(element);\r
    return () => observer.disconnect();\r
  }, []);\r
\r
  return (\r
    <div\r
      ref={ref}\r
      style={{ transitionDelay: \`\${delay}ms\` }}\r
      className={\`transition duration-500 ease-out motion-reduce:transform-none motion-reduce:transition-opacity \${visible ? "" : HIDDEN[variant]}\`}\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};