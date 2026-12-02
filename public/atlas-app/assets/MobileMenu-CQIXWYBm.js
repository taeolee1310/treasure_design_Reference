var e=`import { useEffect, useId, useRef, useState } from "react";\r
\r
export interface MobileMenuLink {\r
  readonly href: string;\r
  readonly label: string;\r
}\r
\r
export interface MobileMenuProps {\r
  readonly links: readonly MobileMenuLink[];\r
  readonly current: string;\r
  readonly onNavigate: (href: string) => void;\r
  readonly openLabel?: string;\r
  readonly closeLabel?: string;\r
  readonly label?: string;\r
}\r
\r
/**\r
 * Hamburger button that opens the site menu on small screens. The button says what it\r
 * does ("메뉴 열기"/"메뉴 닫기") and has aria-expanded. Opening moves focus to the first\r
 * link; Escape or choosing a link closes it and returns focus to the button.\r
 */\r
export function MobileMenu({\r
  links,\r
  current,\r
  onNavigate,\r
  openLabel = "메뉴 열기",\r
  closeLabel = "메뉴 닫기",\r
  label = "주 메뉴",\r
}: MobileMenuProps) {\r
  const panelId = useId();\r
  const [open, setOpen] = useState(false);\r
  const buttonRef = useRef<HTMLButtonElement>(null);\r
  const panelRef = useRef<HTMLElement>(null);\r
\r
  useEffect(() => {\r
    if (open) panelRef.current?.querySelector("a")?.focus();\r
  }, [open]);\r
\r
  function close() {\r
    setOpen(false);\r
    buttonRef.current?.focus();\r
  }\r
\r
  return (\r
    <div className="relative">\r
      <button\r
        ref={buttonRef}\r
        type="button"\r
        aria-label={open ? closeLabel : openLabel}\r
        aria-expanded={open}\r
        aria-controls={panelId}\r
        onClick={() => (open ? close() : setOpen(true))}\r
        className="grid size-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
      >\r
        <svg\r
          viewBox="0 0 20 20"\r
          fill="none"\r
          stroke="currentColor"\r
          strokeWidth="1.8"\r
          strokeLinecap="round"\r
          aria-hidden="true"\r
          className="size-5"\r
        >\r
          {open ? <path d="M5 5l10 10M15 5 5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}\r
        </svg>\r
      </button>\r
      <nav\r
        ref={panelRef}\r
        id={panelId}\r
        aria-label={label}\r
        hidden={!open}\r
        onKeyDown={(event) => {\r
          if (event.key === "Escape") close();\r
        }}\r
        className="absolute top-full right-0 z-20 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"\r
      >\r
        <ul className="space-y-0.5">\r
          {links.map((link) => (\r
            <li key={link.href}>\r
              <a\r
                href={link.href}\r
                aria-current={link.href === current ? "page" : undefined}\r
                onClick={(event) => {\r
                  event.preventDefault();\r
                  onNavigate(link.href);\r
                  close();\r
                }}\r
                className="block rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none aria-[current=page]:font-semibold aria-[current=page]:text-slate-900"\r
              >\r
                {link.label}\r
              </a>\r
            </li>\r
          ))}\r
        </ul>\r
      </nav>\r
    </div>\r
  );\r
}\r
`;export{e as default};