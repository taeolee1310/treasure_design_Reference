var e=`import type { ReactNode } from "react";\r
\r
export interface LoadingOverlayProps {\r
  readonly loading: boolean;\r
  /** Says what is happening, e.g. "저장하는 중". */\r
  readonly label?: string;\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Covers one region while it is busy, so nothing inside can be changed half-way.\r
 *\r
 * The content is \`inert\` (no clicks, no focus, hidden from assistive tech) and the\r
 * region is \`aria-busy\`. The label sits in a status region outside the inert part.\r
 * Block only the region that is saving, never the whole page.\r
 */\r
export function LoadingOverlay({ loading, label = "저장하는 중", children }: LoadingOverlayProps) {\r
  return (\r
    <div className="relative" aria-busy={loading}>\r
      <div inert={loading}>{children}</div>\r
      <div\r
        role="status"\r
        className={\`absolute inset-0 grid place-items-center rounded-[inherit] bg-white/75 transition-opacity duration-200 motion-reduce:transition-none \${\r
          loading ? "opacity-100" : "pointer-events-none opacity-0"\r
        }\`}\r
      >\r
        {loading ? (\r
          <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">\r
            <span\r
              aria-hidden="true"\r
              className="size-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none"\r
            />\r
            {label}\r
          </span>\r
        ) : null}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};