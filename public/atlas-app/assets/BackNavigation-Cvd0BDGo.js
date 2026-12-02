var e=`import { useCallback, useRef } from "react";\r
\r
/**\r
 * Remembers where a list was (scroll position and the item that was opened) so that\r
 * coming back from a detail view returns the reader to the same spot. Call \`save\` before\r
 * leaving the list and \`restore\` when the list shows again; \`restore\` returns the id of\r
 * the opened item so you can put focus back on it.\r
 */\r
export function useListPosition() {\r
  const savedRef = useRef<{ readonly scrollTop: number; readonly itemId: string } | null>(null);\r
\r
  const save = useCallback((list: HTMLElement | null, itemId: string) => {\r
    savedRef.current = { scrollTop: list?.scrollTop ?? 0, itemId };\r
  }, []);\r
\r
  const restore = useCallback((list: HTMLElement | null) => {\r
    const saved = savedRef.current;\r
    if (!saved || !list) return null;\r
    list.scrollTop = saved.scrollTop;\r
    savedRef.current = null;\r
    return saved.itemId;\r
  }, []);\r
\r
  return { save, restore };\r
}\r
\r
export interface BackButtonProps {\r
  /** Where it goes, e.g. "목록". Read as "목록으로 돌아가기". */\r
  readonly label: string;\r
  readonly onBack: () => void;\r
  readonly suffix?: string;\r
}\r
\r
/**\r
 * Back link at the top of a detail view that names where it goes ("← 목록"), instead\r
 * of a bare arrow. Pair it with useListPosition so the list comes back as it was.\r
 */\r
export function BackButton({ label, onBack, suffix = "으로 돌아가기" }: BackButtonProps) {\r
  return (\r
    <button\r
      type="button"\r
      aria-label={\`\${label}\${suffix}\`}\r
      onClick={onBack}\r
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
    >\r
      <span aria-hidden="true">←</span>\r
      {label}\r
    </button>\r
  );\r
}\r
`;export{e as default};