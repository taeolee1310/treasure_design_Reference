var e=`import { useEffect, useRef, useState } from "react";\r
\r
export interface RepostMenuProps {\r
  readonly reposted: boolean;\r
  readonly count: number;\r
  readonly onRepost: (reposted: boolean) => void;\r
  readonly onQuote: () => void;\r
  readonly labels?: {\r
    readonly button: string;\r
    readonly repost: string;\r
    readonly undo: string;\r
    readonly quote: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  button: "리포스트",\r
  repost: "리포스트",\r
  undo: "리포스트 취소",\r
  quote: "인용하기",\r
};\r
\r
function RepostIcon() {\r
  return (\r
    <svg\r
      viewBox="0 0 24 24"\r
      aria-hidden="true"\r
      className="size-5 fill-none stroke-current stroke-2"\r
    >\r
      <path\r
        d="M7 7h10l-3-3M17 17H7l3 3M17 7v5M7 17v-5"\r
        strokeLinecap="round"\r
        strokeLinejoin="round"\r
      />\r
    </svg>\r
  );\r
}\r
\r
/**\r
 * Repost button that opens a two-item menu: share the post to your followers as is, or\r
 * quote it with your own words. Once reposted, the same menu offers to undo it.\r
 */\r
export function RepostMenu({\r
  reposted,\r
  count,\r
  onRepost,\r
  onQuote,\r
  labels = DEFAULT_LABELS,\r
}: RepostMenuProps) {\r
  const [open, setOpen] = useState(false);\r
  const menuRef = useRef<HTMLDivElement>(null);\r
\r
  useEffect(() => {\r
    if (open) menuRef.current?.querySelector("button")?.focus();\r
  }, [open]);\r
\r
  return (\r
    <div className="relative">\r
      <button\r
        type="button"\r
        aria-haspopup="menu"\r
        aria-expanded={open}\r
        aria-label={\`\${labels.button} \${count}\`}\r
        onClick={() => setOpen((value) => !value)}\r
        className={\`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm hover:bg-slate-100 \${reposted ? "text-emerald-600" : "text-slate-700"}\`}\r
      >\r
        <RepostIcon />\r
        <span className="tabular-nums">{count}</span>\r
      </button>\r
      {open ? (\r
        <div\r
          ref={menuRef}\r
          role="menu"\r
          onKeyDown={(event) => event.key === "Escape" && setOpen(false)}\r
          className="absolute bottom-full left-0 z-10 mb-1 grid w-36 rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-200"\r
        >\r
          <button\r
            type="button"\r
            role="menuitem"\r
            onClick={() => {\r
              onRepost(!reposted);\r
              setOpen(false);\r
            }}\r
            className="rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-100 focus-visible:bg-slate-100"\r
          >\r
            {reposted ? labels.undo : labels.repost}\r
          </button>\r
          <button\r
            type="button"\r
            role="menuitem"\r
            onClick={() => {\r
              onQuote();\r
              setOpen(false);\r
            }}\r
            className="rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-100 focus-visible:bg-slate-100"\r
          >\r
            {labels.quote}\r
          </button>\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};