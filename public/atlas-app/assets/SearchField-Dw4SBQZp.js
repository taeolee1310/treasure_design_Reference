var e=`import { useEffect, useRef } from "react";\r
\r
export interface SearchFieldProps {\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  /** Accessible name and placeholder, e.g. "문서 검색". */\r
  readonly label: string;\r
  /** Single key that focuses the field from anywhere on the page. */\r
  readonly shortcut?: string;\r
  readonly clearLabel?: string;\r
}\r
\r
function isTypingTarget(target: EventTarget | null) {\r
  return (\r
    target instanceof HTMLElement &&\r
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))\r
  );\r
}\r
\r
/**\r
 * Search input with a clear button and a focus shortcut ("/" by default).\r
 *\r
 * The shortcut is ignored while the user types in another field. Escape clears the\r
 * text; the clear button returns focus to the input so typing can continue.\r
 */\r
export function SearchField({\r
  value,\r
  onChange,\r
  label,\r
  shortcut = "/",\r
  clearLabel = "검색어 지우기",\r
}: SearchFieldProps) {\r
  const inputRef = useRef<HTMLInputElement>(null);\r
\r
  useEffect(() => {\r
    function handleKeyDown(event: KeyboardEvent) {\r
      if (event.key !== shortcut || event.metaKey || event.ctrlKey || event.altKey) return;\r
      if (isTypingTarget(event.target)) return;\r
      event.preventDefault();\r
      inputRef.current?.focus();\r
    }\r
    document.addEventListener("keydown", handleKeyDown);\r
    return () => document.removeEventListener("keydown", handleKeyDown);\r
  }, [shortcut]);\r
\r
  return (\r
    <div role="search" className="relative">\r
      <svg\r
        viewBox="0 0 20 20"\r
        fill="none"\r
        stroke="currentColor"\r
        strokeWidth="1.8"\r
        aria-hidden="true"\r
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"\r
      >\r
        <circle cx="9" cy="9" r="5.5" />\r
        <path d="m13.5 13.5 3.5 3.5" strokeLinecap="round" />\r
      </svg>\r
      <input\r
        ref={inputRef}\r
        type="search"\r
        aria-label={label}\r
        aria-keyshortcuts={shortcut}\r
        placeholder={label}\r
        value={value}\r
        onChange={(event) => onChange(event.target.value)}\r
        onKeyDown={(event) => {\r
          if (event.key === "Escape" && value) {\r
            event.preventDefault();\r
            onChange("");\r
          }\r
        }}\r
        className="block w-full rounded-lg border border-slate-300 bg-white py-2 pr-10 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none [&::-webkit-search-cancel-button]:hidden"\r
      />\r
      {value ? (\r
        <button\r
          type="button"\r
          aria-label={clearLabel}\r
          onClick={() => {\r
            onChange("");\r
            inputRef.current?.focus();\r
          }}\r
          className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"\r
        >\r
          <span aria-hidden="true">×</span>\r
        </button>\r
      ) : (\r
        <kbd\r
          aria-hidden="true"\r
          className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded border border-slate-300 px-1.5 font-sans text-xs text-slate-500"\r
        >\r
          {shortcut}\r
        </kbd>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};