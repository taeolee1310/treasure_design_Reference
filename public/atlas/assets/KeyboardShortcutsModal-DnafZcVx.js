var e=`import { useEffect, useRef, type KeyboardEvent } from "react";\r
\r
export interface ShortcutEntry {\r
  readonly keys: readonly string[];\r
  readonly description: string;\r
}\r
\r
export interface KeyboardShortcutsModalProps {\r
  readonly open: boolean;\r
  readonly shortcuts: readonly ShortcutEntry[];\r
  readonly onClose: () => void;\r
}\r
\r
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';\r
\r
/**\r
 * Keyboard shortcut reference sheet opened with \`?\` or a help button, grouping key chords\r
 * in semantic \`<kbd>\` tags so power users can learn shortcuts without leaving their task.\r
 * Opening moves focus into the sheet, Tab stays inside it, Escape closes it, and focus\r
 * returns to whatever opened it.\r
 */\r
export function KeyboardShortcutsModal({ open, shortcuts, onClose }: KeyboardShortcutsModalProps) {\r
  const dialogRef = useRef<HTMLDivElement>(null);\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;\r
    dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();\r
    return () => {\r
      if (opener?.isConnected) opener.focus();\r
    };\r
  }, [open]);\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    if (event.key === "Escape") {\r
      event.preventDefault();\r
      onClose();\r
      return;\r
    }\r
    if (event.key !== "Tab") return;\r
    const items = [...(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];\r
    const first = items[0];\r
    const last = items.at(-1);\r
    if (!first || !last) return;\r
    if (event.shiftKey && document.activeElement === first) {\r
      event.preventDefault();\r
      last.focus();\r
    } else if (!event.shiftKey && document.activeElement === last) {\r
      event.preventDefault();\r
      first.focus();\r
    }\r
  }\r
\r
  if (!open) return null;\r
\r
  return (\r
    <div\r
      ref={dialogRef}\r
      role="dialog"\r
      aria-modal="true"\r
      aria-label="단축키 안내"\r
      onKeyDown={handleKeyDown}\r
      className="w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-4 shadow-lg"\r
    >\r
      <header className="mb-3 flex items-center justify-between">\r
        <h3 className="text-sm font-semibold text-slate-900">단축키 안내</h3>\r
        <button\r
          type="button"\r
          onClick={onClose}\r
          className="rounded-md px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          닫기\r
        </button>\r
      </header>\r
      <dl className="divide-y divide-slate-100 text-xs">\r
        {shortcuts.map((item) => (\r
          <div key={item.description} className="flex items-center justify-between py-2">\r
            <dt className="text-slate-700">{item.description}</dt>\r
            <dd className="flex items-center gap-1">\r
              {item.keys.map((key) => (\r
                <kbd\r
                  key={key}\r
                  className="rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] text-slate-800"\r
                >\r
                  {key}\r
                </kbd>\r
              ))}\r
            </dd>\r
          </div>\r
        ))}\r
      </dl>\r
    </div>\r
  );\r
}\r
`;export{e as default};