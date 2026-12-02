var e=`import { useId, type ReactNode } from "react";\r
\r
export interface NotFoundPageProps {\r
  /** Way back, usually a link to the home page. */\r
  readonly homeAction: ReactNode;\r
  readonly onSearch: (query: string) => void;\r
  readonly title?: string;\r
  readonly description?: string;\r
  readonly searchPlaceholder?: string;\r
  readonly searchLabel?: string;\r
}\r
\r
/**\r
 * 404 page that admits the problem plainly and offers two ways forward: search, or\r
 * go home. Keep the site header and footer around it so people are not stranded.\r
 * The heading is the first thing read; the status code is secondary.\r
 */\r
export function NotFoundPage({\r
  homeAction,\r
  onSearch,\r
  title = "페이지를 찾을 수 없어요",\r
  description = "주소가 바뀌었거나 삭제된 페이지예요.",\r
  searchPlaceholder = "찾으려던 내용",\r
  searchLabel = "검색",\r
}: NotFoundPageProps) {\r
  const inputId = useId();\r
  return (\r
    <section className="px-6 py-8 text-center">\r
      <p className="text-xs font-semibold text-slate-400">404</p>\r
      <h1 className="mt-1 text-lg font-semibold text-slate-900">{title}</h1>\r
      <p className="mt-1 text-sm text-slate-500">{description}</p>\r
      <form\r
        role="search"\r
        onSubmit={(event) => {\r
          event.preventDefault();\r
          const query = new FormData(event.currentTarget).get("q");\r
          if (typeof query === "string" && query.trim()) onSearch(query.trim());\r
        }}\r
        className="mx-auto mt-4 flex max-w-60 gap-2"\r
      >\r
        <label htmlFor={inputId} className="sr-only">\r
          {searchLabel}\r
        </label>\r
        <input\r
          id={inputId}\r
          name="q"\r
          type="search"\r
          placeholder={searchPlaceholder}\r
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"\r
        />\r
        <button\r
          type="submit"\r
          className="rounded-lg bg-slate-900 px-3 text-sm font-semibold text-white"\r
        >\r
          {searchLabel}\r
        </button>\r
      </form>\r
      <div className="mt-3 text-sm">{homeAction}</div>\r
    </section>\r
  );\r
}\r
`;export{e as default};