var e=`import type { ReactNode } from "react";\r
\r
export interface EmptyStateProps {\r
  /** Decorative illustration or icon. It is hidden from assistive technology. */\r
  readonly icon?: ReactNode;\r
  readonly title: string;\r
  readonly description?: string;\r
  /** The next step that gets the user out of the empty state. */\r
  readonly action?: ReactNode;\r
}\r
\r
/** Explains why there is nothing to show and what the user can do next. */\r
export function EmptyState({ icon, title, description, action }: EmptyStateProps) {\r
  return (\r
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">\r
      {icon ? (\r
        <div\r
          aria-hidden="true"\r
          className="mb-4 grid size-12 place-items-center rounded-full bg-slate-100 text-slate-500"\r
        >\r
          {icon}\r
        </div>\r
      ) : null}\r
      <p className="text-base font-semibold text-slate-900">{title}</p>\r
      {description ? (\r
        <p className="mt-1.5 max-w-xs text-sm leading-6 text-slate-500">{description}</p>\r
      ) : null}\r
      {action ? <div className="mt-5">{action}</div> : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};