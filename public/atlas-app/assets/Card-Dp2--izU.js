var e=`import type { ReactNode } from "react";\r
\r
export interface CardProps {\r
  readonly href: string;\r
  readonly title: string;\r
  readonly summary: string;\r
  /** Decorative image area. */\r
  readonly media: ReactNode;\r
  readonly meta?: string;\r
  /** Extra control (e.g. a bookmark button); stays clickable above the card link. */\r
  readonly action?: ReactNode;\r
  readonly onOpen?: (href: string) => void;\r
}\r
\r
/**\r
 * Image, title and summary grouped in one box. The title is the only link, stretched over\r
 * the whole card with a pseudo-element, so screen readers hear one short link instead of\r
 * the whole card text, and a secondary button inside still works on its own.\r
 */\r
export function Card({ href, title, summary, media, meta, action, onOpen }: CardProps) {\r
  return (\r
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md has-focus-visible:ring-2 has-focus-visible:ring-blue-600">\r
      <div aria-hidden="true" className="aspect-[16/10] overflow-hidden bg-slate-100">\r
        {media}\r
      </div>\r
      <div className="flex flex-1 flex-col gap-1 p-3">\r
        {meta ? <p className="text-xs text-slate-500">{meta}</p> : null}\r
        <h3 className="text-sm font-semibold text-slate-900">\r
          <a\r
            href={href}\r
            onClick={(event) => {\r
              if (!onOpen) return;\r
              event.preventDefault();\r
              onOpen(href);\r
            }}\r
            className="after:absolute after:inset-0 focus:outline-none group-hover:underline"\r
          >\r
            {title}\r
          </a>\r
        </h3>\r
        <p className="line-clamp-2 text-xs leading-5 text-slate-600">{summary}</p>\r
      </div>\r
      {action ? <div className="absolute top-2 right-2 z-10">{action}</div> : null}\r
    </article>\r
  );\r
}\r
`;export{e as default};