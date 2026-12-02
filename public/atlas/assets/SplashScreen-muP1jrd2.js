var e=`import { useEffect, useState, type ReactNode } from "react";\r
\r
export interface SplashScreenProps {\r
  /** True once the app finished loading. */\r
  readonly ready: boolean;\r
  readonly logo: ReactNode;\r
  readonly label: string;\r
  readonly children: ReactNode;\r
  /** Shortest time on screen, so it does not flash by. */\r
  readonly minMs?: number;\r
}\r
\r
/**\r
 * Brand screen shown while the app starts. It stays at least \`minMs\` so it does not\r
 * flicker, then fades into the app as soon as loading is done; it never waits longer\r
 * than the loading itself. Screen readers hear a busy state.\r
 */\r
export function SplashScreen({ ready, logo, label, children, minMs = 600 }: SplashScreenProps) {\r
  const [minPassed, setMinPassed] = useState(false);\r
\r
  useEffect(() => {\r
    const timer = window.setTimeout(() => setMinPassed(true), minMs);\r
    return () => window.clearTimeout(timer);\r
  }, [minMs]);\r
\r
  const showApp = ready && minPassed;\r
  return (\r
    <div aria-busy={!showApp} className="relative h-full">\r
      {showApp ? (\r
        <div className="h-full transition-opacity duration-300 motion-reduce:transition-none starting:opacity-0">\r
          {children}\r
        </div>\r
      ) : (\r
        <div role="status" className="grid h-full place-items-center bg-slate-900 text-white">\r
          <div className="grid justify-items-center gap-4">\r
            <div aria-hidden="true">{logo}</div>\r
            <span className="sr-only">{label}</span>\r
            <span\r
              aria-hidden="true"\r
              className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"\r
            />\r
          </div>\r
        </div>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};