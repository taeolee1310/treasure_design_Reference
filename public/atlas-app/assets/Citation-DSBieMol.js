var e=`import { useId, useState } from "react";\r
\r
export interface CitationSource {\r
  readonly title: string;\r
  readonly site: string;\r
  readonly url: string;\r
}\r
\r
export interface CitationProps {\r
  readonly index: number;\r
  readonly source: CitationSource;\r
  readonly openLabel?: string;\r
}\r
\r
/**\r
 * Numbered marker after a claim that opens a small card with the source's title and\r
 * site, and a link to it. The number matches the source list under the answer, so\r
 * the claim can be checked either way.\r
 */\r
export function Citation({ index, source, openLabel = "원문 열기" }: CitationProps) {\r
  const id = useId();\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <span className="relative inline-block">\r
      <button\r
        type="button"\r
        aria-expanded={open}\r
        aria-controls={id}\r
        aria-label={\`출처 \${index}: \${source.title}\`}\r
        onClick={() => setOpen((value) => !value)}\r
        className="mx-0.5 inline-grid h-4 min-w-4 -translate-y-1 place-items-center rounded bg-slate-200 px-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-300"\r
      >\r
        {index}\r
      </button>\r
      {open ? (\r
        <span\r
          id={id}\r
          role="note"\r
          onKeyDown={(event) => event.key === "Escape" && setOpen(false)}\r
          className="absolute top-full left-0 z-10 mt-1 block w-56 rounded-xl bg-white p-3 text-left text-xs shadow-lg ring-1 ring-slate-200"\r
        >\r
          <span className="block text-slate-500">{source.site}</span>\r
          <span className="mt-0.5 block font-semibold text-slate-900">{source.title}</span>\r
          <a\r
            href={source.url}\r
            target="_blank"\r
            rel="noreferrer"\r
            className="mt-1 inline-block text-blue-700 underline underline-offset-2"\r
          >\r
            {openLabel}\r
          </a>\r
        </span>\r
      ) : null}\r
    </span>\r
  );\r
}\r
\r
/** Source list under an answer, numbered the same as the markers. */\r
export function CitationList({\r
  sources,\r
  label = "출처",\r
}: {\r
  readonly sources: readonly CitationSource[];\r
  readonly label?: string;\r
}) {\r
  return (\r
    <section aria-label={label} className="mt-3 border-t border-slate-100 pt-2">\r
      <ol className="grid gap-1 text-xs text-slate-600">\r
        {sources.map((source, index) => (\r
          <li key={source.url} className="flex gap-2">\r
            <span className="text-slate-400 tabular-nums">{index + 1}</span>\r
            <a href={source.url} target="_blank" rel="noreferrer" className="hover:underline">\r
              {source.title} · {source.site}\r
            </a>\r
          </li>\r
        ))}\r
      </ol>\r
    </section>\r
  );\r
}\r
`;export{e as default};