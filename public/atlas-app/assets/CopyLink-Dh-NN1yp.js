var e=`import { useEffect, useId, useRef, useState } from "react";\r
\r
export interface CopyLinkProps {\r
  readonly label: string;\r
  readonly url: string;\r
  readonly copyLabel?: string;\r
  readonly copiedLabel?: string;\r
}\r
\r
/**\r
 * Read-only link field with a copy button. Copying selects the text as well, so a\r
 * manual copy still works if the clipboard is blocked, and the result is announced.\r
 */\r
export function CopyLink({\r
  label,\r
  url,\r
  copyLabel = "복사",\r
  copiedLabel = "링크를 복사했어요",\r
}: CopyLinkProps) {\r
  const id = useId();\r
  const inputRef = useRef<HTMLInputElement>(null);\r
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");\r
\r
  useEffect(() => {\r
    if (state === "idle") return;\r
    const timer = window.setTimeout(() => setState("idle"), 2000);\r
    return () => window.clearTimeout(timer);\r
  }, [state]);\r
\r
  async function copy() {\r
    inputRef.current?.select();\r
    try {\r
      await navigator.clipboard.writeText(url);\r
      setState("copied");\r
    } catch {\r
      setState("failed");\r
    }\r
  }\r
\r
  return (\r
    <div className="grid gap-1.5">\r
      <label htmlFor={id} className="text-sm font-medium text-slate-900">\r
        {label}\r
      </label>\r
      <div className="flex gap-2">\r
        <input\r
          ref={inputRef}\r
          id={id}\r
          readOnly\r
          value={url}\r
          onFocus={(event) => event.currentTarget.select()}\r
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700"\r
        />\r
        <button\r
          type="button"\r
          onClick={copy}\r
          className="shrink-0 rounded-lg bg-slate-900 px-3 text-sm font-semibold text-white"\r
        >\r
          {copyLabel}\r
        </button>\r
      </div>\r
      <p\r
        role="status"\r
        className={\`h-4 text-xs \${state === "failed" ? "text-rose-600" : "text-emerald-700"}\`}\r
      >\r
        {state === "copied"\r
          ? copiedLabel\r
          : state === "failed"\r
            ? "복사하지 못했어요. 선택된 주소를 직접 복사해 주세요"\r
            : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};