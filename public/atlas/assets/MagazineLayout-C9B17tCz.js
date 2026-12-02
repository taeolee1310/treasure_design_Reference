var e=`import type { ReactNode } from "react";\r
\r
export interface MagazineStory {\r
  readonly id: string;\r
  readonly kicker: string;\r
  readonly title: string;\r
  readonly visual: ReactNode;\r
  readonly href: string;\r
}\r
\r
export interface MagazineLayoutProps {\r
  readonly lead: MagazineStory;\r
  readonly stories: readonly MagazineStory[];\r
  readonly onOpen?: (story: MagazineStory) => void;\r
}\r
\r
/**\r
 * Editorial layout: one lead story big on the left, smaller stories stacked beside it.\r
 * Size and position set the hierarchy; on narrow containers everything stacks with the\r
 * lead first. Headlines are links and the order matches the visual order.\r
 */\r
export function MagazineLayout({ lead, stories, onOpen }: MagazineLayoutProps) {\r
  const link = (story: MagazineStory, className: string) => (\r
    <a\r
      href={story.href}\r
      onClick={(event) => {\r
        if (!onOpen) return;\r
        event.preventDefault();\r
        onOpen(story);\r
      }}\r
      className={\`hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${className}\`}\r
    >\r
      {story.title}\r
    </a>\r
  );\r
  return (\r
    <div className="@container">\r
      <div className="grid gap-3 @md:grid-cols-[1.6fr_1fr]">\r
        <article>\r
          <div aria-hidden="true" className="aspect-[4/3] overflow-hidden rounded-xl">\r
            {lead.visual}\r
          </div>\r
          <p className="mt-2 text-xs font-semibold text-rose-700">{lead.kicker}</p>\r
          <h3>{link(lead, "text-lg leading-snug font-bold text-slate-900")}</h3>\r
        </article>\r
        <div className="grid content-start gap-3">\r
          {stories.map((story) => (\r
            <article key={story.id} className="grid grid-cols-[4rem_1fr] gap-2">\r
              <div aria-hidden="true" className="aspect-square overflow-hidden rounded-lg">\r
                {story.visual}\r
              </div>\r
              <div>\r
                <p className="text-[11px] font-semibold text-slate-500">{story.kicker}</p>\r
                <h3>{link(story, "text-sm leading-snug font-semibold text-slate-900")}</h3>\r
              </div>\r
            </article>\r
          ))}\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};