var e=`import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";\r
\r
export interface ReadMoreProps {\r
  readonly children: ReactNode;\r
  /** Lines shown while collapsed. */\r
  readonly lines?: number;\r
  readonly moreLabel?: string;\r
  readonly lessLabel?: string;\r
}\r
\r
/**\r
 * Long text cut to a few lines with a "더 보기" button that expands it in place.\r
 * The button only appears when the text really overflows, says whether it will expand\r
 * or collapse (aria-expanded) and stays right after the text, so focus does not jump.\r
 */\r
export function ReadMore({\r
  children,\r
  lines = 3,\r
  moreLabel = "더 보기",\r
  lessLabel = "접기",\r
}: ReadMoreProps) {\r
  const id = useId();\r
  const textRef = useRef<HTMLDivElement>(null);\r
  const [open, setOpen] = useState(false);\r
  const [overflows, setOverflows] = useState(false);\r
\r
  useLayoutEffect(() => {\r
    const element = textRef.current;\r
    if (!element || open) return;\r
    const measure = () => setOverflows(element.scrollHeight > element.clientHeight + 1);\r
    measure();\r
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;\r
    observer?.observe(element);\r
    return () => observer?.disconnect();\r
  }, [children, lines, open]);\r
\r
  return (\r
    <div>\r
      <div\r
        ref={textRef}\r
        id={id}\r
        className="text-sm leading-6 text-slate-700"\r
        style={\r
          open\r
            ? undefined\r
            : {\r
                display: "-webkit-box",\r
                WebkitBoxOrient: "vertical",\r
                WebkitLineClamp: lines,\r
                overflow: "hidden",\r
              }\r
        }\r
      >\r
        {children}\r
      </div>\r
      {overflows || open ? (\r
        <button\r
          type="button"\r
          aria-expanded={open}\r
          aria-controls={id}\r
          onClick={() => setOpen((value) => !value)}\r
          className="mt-1 text-sm font-medium text-slate-900 underline underline-offset-2 hover:text-blue-700"\r
        >\r
          {open ? lessLabel : moreLabel}\r
        </button>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};