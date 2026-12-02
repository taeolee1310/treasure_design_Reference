var e=`import { useEffect, useState } from "react";\r
\r
export interface TopLoadingBarProps {\r
  readonly loading: boolean;\r
  /** Read by screen readers while the bar is shown. */\r
  readonly label?: string;\r
  /** Wait this long before showing anything, so fast navigations do not flash. */\r
  readonly delayMs?: number;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Thin bar along the top edge while a page or view loads. It creeps toward 90% while\r
 * waiting (the real duration is unknown), jumps to 100% when loading ends and fades out.\r
 * Position it yourself (fixed top-0 for a page, absolute inside a container).\r
 */\r
export function TopLoadingBar({\r
  loading,\r
  label = "페이지 불러오는 중",\r
  delayMs = 150,\r
  className = "",\r
}: TopLoadingBarProps) {\r
  const [progress, setProgress] = useState(0);\r
  const [visible, setVisible] = useState(false);\r
\r
  // While loading: show after the delay, then creep toward 90%.\r
  useEffect(() => {\r
    if (!loading) return undefined;\r
    let trickle = 0;\r
    const show = window.setTimeout(() => {\r
      setVisible(true);\r
      setProgress(0.1);\r
      trickle = window.setInterval(() => setProgress((value) => value + (0.9 - value) * 0.15), 200);\r
    }, delayMs);\r
    return () => {\r
      window.clearTimeout(show);\r
      window.clearInterval(trickle);\r
    };\r
  }, [loading, delayMs]);\r
\r
  // When loading ends while shown: fill up, then fade out.\r
  useEffect(() => {\r
    if (loading || !visible) return undefined;\r
    const finish = window.setTimeout(() => setProgress(1), 0);\r
    const hide = window.setTimeout(() => {\r
      setVisible(false);\r
      setProgress(0);\r
    }, 350);\r
    return () => {\r
      window.clearTimeout(finish);\r
      window.clearTimeout(hide);\r
    };\r
  }, [loading, visible]);\r
\r
  return (\r
    <div\r
      role="progressbar"\r
      aria-label={label}\r
      aria-hidden={!visible}\r
      className={\`pointer-events-none h-0.5 overflow-hidden transition-opacity duration-300 \${visible && progress < 1 ? "opacity-100" : "opacity-0"} \${className}\`}\r
    >\r
      <div\r
        className="h-full origin-left bg-blue-600 transition-transform duration-200 ease-out motion-reduce:transition-none"\r
        style={{ transform: \`scaleX(\${progress})\` }}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};