var e=`import { useEffect, useRef, useState, type ReactNode } from "react";\r
\r
export interface DelayedLoadingOptions {\r
  /** Waits this long before showing anything; fast answers never flash a spinner. */\r
  readonly delayMs?: number;\r
  /** Once shown, keeps the spinner at least this long so it does not blink. */\r
  readonly minDurationMs?: number;\r
}\r
\r
/**\r
 * Turns a raw \`loading\` flag into "should the spinner be visible right now".\r
 * While it returns true, keep showing the spinner instead of the new content.\r
 */\r
export function useDelayedLoading(\r
  loading: boolean,\r
  { delayMs = 400, minDurationMs = 600 }: DelayedLoadingOptions = {},\r
) {\r
  const [visible, setVisible] = useState(false);\r
  const shownAtRef = useRef(0);\r
\r
  useEffect(() => {\r
    if (loading && !visible) {\r
      const timer = window.setTimeout(() => {\r
        shownAtRef.current = Date.now();\r
        setVisible(true);\r
      }, delayMs);\r
      return () => window.clearTimeout(timer);\r
    }\r
    if (!loading && visible) {\r
      const left = minDurationMs - (Date.now() - shownAtRef.current);\r
      const timer = window.setTimeout(() => setVisible(false), Math.max(0, left));\r
      return () => window.clearTimeout(timer);\r
    }\r
    return undefined;\r
  }, [loading, visible, delayMs, minDurationMs]);\r
\r
  return visible;\r
}\r
\r
export interface DelayedSpinnerProps extends DelayedLoadingOptions {\r
  readonly loading: boolean;\r
  readonly label?: string;\r
  /** The loaded content. Hidden while loading and while the spinner finishes its minimum time. */\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Shows a spinner only when the wait is long enough to notice, then the content.\r
 * During the short delay nothing is shown, which reads as "instant" for fast answers.\r
 */\r
export function DelayedSpinner({\r
  loading,\r
  label = "불러오는 중",\r
  children,\r
  ...options\r
}: DelayedSpinnerProps) {\r
  const spinnerVisible = useDelayedLoading(loading, options);\r
\r
  if (spinnerVisible) {\r
    return (\r
      <span role="status" className="inline-flex items-center gap-2 text-sm text-slate-600">\r
        <span\r
          aria-hidden="true"\r
          className="size-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none"\r
        />\r
        {label}\r
      </span>\r
    );\r
  }\r
  return loading ? null : children;\r
}\r
`;export{e as default};