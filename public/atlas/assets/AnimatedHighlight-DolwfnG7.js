var e=`import { useEffect, useRef, useState, type ReactNode } from "react";\r
\r
export interface AnimatedHighlightProps {\r
  readonly children: ReactNode;\r
  readonly delay?: number;\r
}\r
\r
/**\r
 * Marker that sweeps behind a key phrase, left to right, the first time it scrolls into\r
 * view. It is a real <mark>, so the emphasis does not depend on the animation; without\r
 * IntersectionObserver or with reduced motion it is simply highlighted.\r
 */\r
export function AnimatedHighlight({ children, delay = 200 }: AnimatedHighlightProps) {\r
  const ref = useRef<HTMLElement>(null);\r
  const [on, setOn] = useState(() => typeof IntersectionObserver === "undefined");\r
\r
  useEffect(() => {\r
    const element = ref.current;\r
    if (!element || typeof IntersectionObserver === "undefined") return;\r
    const observer = new IntersectionObserver(([entry]) => {\r
      if (entry?.isIntersecting) {\r
        setOn(true);\r
        observer.disconnect();\r
      }\r
    });\r
    observer.observe(element);\r
    return () => observer.disconnect();\r
  }, []);\r
\r
  return (\r
    <mark\r
      ref={ref}\r
      style={{ transitionDelay: \`\${delay}ms\` }}\r
      className={\`bg-gradient-to-r from-amber-200 to-amber-200 bg-left bg-no-repeat px-0.5 text-inherit transition-[background-size] duration-700 ease-out motion-reduce:bg-size-[100%_100%] motion-reduce:transition-none \${on ? "bg-size-[100%_100%]" : "bg-size-[0%_100%]"}\`}\r
    >\r
      {children}\r
    </mark>\r
  );\r
}\r
`;export{e as default};