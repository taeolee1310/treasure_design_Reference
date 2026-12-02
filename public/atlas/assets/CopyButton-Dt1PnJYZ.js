var e=`import { useEffect, useRef, useState } from "react";\r
\r
export interface CopyButtonProps {\r
  readonly text: string;\r
  readonly label?: string;\r
  readonly copiedLabel?: string;\r
  readonly failedLabel?: string;\r
  /** How long the copied state stays. */\r
  readonly resetMs?: number;\r
}\r
\r
/**\r
 * Copies text with the Clipboard API and confirms it in place ("복사됨") for a moment.\r
 * The result is also announced in a polite live region. If copying is blocked, it says\r
 * so, so the user can select the text by hand.\r
 */\r
export function CopyButton({\r
  text,\r
  label = "복사",\r
  copiedLabel = "복사됨",\r
  failedLabel = "복사하지 못했어요",\r
  resetMs = 2000,\r
}: CopyButtonProps) {\r
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");\r
  const timerRef = useRef(0);\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  async function copy() {\r
    try {\r
      await navigator.clipboard.writeText(text);\r
      setState("copied");\r
    } catch {\r
      setState("failed");\r
    }\r
    window.clearTimeout(timerRef.current);\r
    timerRef.current = window.setTimeout(() => setState("idle"), resetMs);\r
  }\r
\r
  return (\r
    <>\r
      <button\r
        type="button"\r
        onClick={() => void copy()}\r
        className={\`inline-flex h-9 min-w-20 items-center justify-center gap-1 rounded-lg border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${\r
          state === "copied"\r
            ? "border-emerald-200 bg-emerald-50 text-emerald-700"\r
            : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"\r
        }\`}\r
      >\r
        {state === "copied" ? <span aria-hidden="true">✓</span> : null}\r
        {state === "copied" ? copiedLabel : label}\r
      </button>\r
      <span role="status" className="sr-only">\r
        {state === "copied" ? copiedLabel : state === "failed" ? failedLabel : ""}\r
      </span>\r
    </>\r
  );\r
}\r
`;export{e as default};