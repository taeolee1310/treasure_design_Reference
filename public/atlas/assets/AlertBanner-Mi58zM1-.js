var e=`import type { ReactNode } from "react";\r
\r
const toneStyles = {\r
  info: {\r
    container: "border-sky-200 bg-sky-50 text-sky-950",\r
    icon: "text-sky-600",\r
    path: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM9 10a1 1 0 0 1 2 0v3.5a1 1 0 1 1-2 0V10Z",\r
  },\r
  success: {\r
    container: "border-emerald-200 bg-emerald-50 text-emerald-950",\r
    icon: "text-emerald-600",\r
    path: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm3.7 6.2-4.2 4.5a1 1 0 0 1-1.5 0l-1.7-1.8a1 1 0 1 1 1.4-1.4l1 1 3.5-3.7a1 1 0 1 1 1.5 1.4Z",\r
  },\r
  warning: {\r
    container: "border-amber-200 bg-amber-50 text-amber-950",\r
    icon: "text-amber-600",\r
    path: "M8.3 3a2 2 0 0 1 3.4 0l6 10.4A2 2 0 0 1 16 16.5H4a2 2 0 0 1-1.7-3.1L8.3 3ZM10 7a1 1 0 0 0-1 1v3a1 1 0 1 0 2 0V8a1 1 0 0 0-1-1Zm0 6.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",\r
  },\r
  error: {\r
    container: "border-rose-200 bg-rose-50 text-rose-950",\r
    icon: "text-rose-600",\r
    path: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4a1 1 0 0 1 1 1v3.5a1 1 0 1 1-2 0V7a1 1 0 0 1 1-1Zm0 7a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z",\r
  },\r
} as const;\r
\r
export type AlertBannerTone = keyof typeof toneStyles;\r
\r
export interface AlertBannerProps {\r
  readonly tone?: AlertBannerTone;\r
  readonly title: string;\r
  readonly children?: ReactNode;\r
  /** Optional call to action, e.g. a link or button. */\r
  readonly action?: ReactNode;\r
  /** Renders a dismiss button when provided. */\r
  readonly onDismiss?: () => void;\r
  readonly dismissLabel?: string;\r
}\r
\r
/**\r
 * Persistent, page-level message that stays until the user acts on it or dismisses it.\r
 * Errors use \`role="alert"\` so they are announced immediately when inserted.\r
 */\r
export function AlertBanner({\r
  tone = "info",\r
  title,\r
  children,\r
  action,\r
  onDismiss,\r
  dismissLabel = "Dismiss",\r
}: AlertBannerProps) {\r
  const styles = toneStyles[tone];\r
\r
  return (\r
    <div\r
      role={tone === "error" ? "alert" : "status"}\r
      className={\`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm \${styles.container}\`}\r
    >\r
      <svg\r
        viewBox="0 0 20 20"\r
        fill="currentColor"\r
        aria-hidden="true"\r
        className={\`mt-0.5 size-5 shrink-0 \${styles.icon}\`}\r
      >\r
        <path fillRule="evenodd" clipRule="evenodd" d={styles.path} />\r
      </svg>\r
      <div className="flex-1">\r
        <p className="font-semibold">{title}</p>\r
        {children ? <div className="mt-1 leading-6 opacity-90">{children}</div> : null}\r
        {action ? <div className="mt-3">{action}</div> : null}\r
      </div>\r
      {onDismiss ? (\r
        <button\r
          type="button"\r
          onClick={onDismiss}\r
          aria-label={dismissLabel}\r
          className="-m-1 grid size-8 shrink-0 place-items-center rounded-full opacity-70 hover:bg-black/5 hover:opacity-100"\r
        >\r
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4">\r
            <path d="M5.3 5.3a1 1 0 0 1 1.4 0L10 8.6l3.3-3.3a1 1 0 1 1 1.4 1.4L11.4 10l3.3 3.3a1 1 0 0 1-1.4 1.4L10 11.4l-3.3 3.3a1 1 0 0 1-1.4-1.4L8.6 10 5.3 6.7a1 1 0 0 1 0-1.4Z" />\r
          </svg>\r
        </button>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};