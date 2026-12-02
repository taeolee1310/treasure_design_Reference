var e=`import type { ReactNode } from "react";\r
\r
export interface HeroSectionProps {\r
  readonly title: string;\r
  readonly description: string;\r
  readonly primary: ReactNode;\r
  readonly secondary?: ReactNode;\r
  /** Decorative visual on the side. */\r
  readonly visual?: ReactNode;\r
}\r
\r
/**\r
 * First screen of a landing page: one clear headline (the page's h1), one sentence that\r
 * says who it is for, a single primary action and at most one secondary. The visual sits\r
 * beside on wide containers and below on narrow ones.\r
 */\r
export function HeroSection({ title, description, primary, secondary, visual }: HeroSectionProps) {\r
  return (\r
    <section className="@container">\r
      <div className="grid items-center gap-5 p-5 @md:grid-cols-[1.2fr_1fr]">\r
        <div>\r
          <h1 className="text-xl leading-tight font-bold text-balance text-slate-900">{title}</h1>\r
          <p className="mt-2 text-sm leading-6 text-pretty text-slate-600">{description}</p>\r
          <div className="mt-4 flex flex-wrap gap-2">\r
            {primary}\r
            {secondary}\r
          </div>\r
        </div>\r
        {visual ? <div aria-hidden="true">{visual}</div> : null}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};