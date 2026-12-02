var e=`import { useId, useState, type FormEvent, type KeyboardEvent } from "react";\r
\r
export interface SearchSuggestionsProps {\r
  readonly label: string;\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  /** Runs the search with a typed or picked term. */\r
  readonly onSearch: (term: string) => void;\r
  /** Suggestions for the current text, best first. */\r
  readonly suggestions: readonly string[];\r
  readonly placeholder?: string;\r
  readonly submitLabel?: string;\r
}\r
\r
/**\r
 * Search box that completes what is being typed. Nothing is pre-selected, so Enter\r
 * always searches the typed text; ↑/↓ move through suggestions and Enter runs the\r
 * highlighted one. The part each suggestion adds to the typed text is shown in bold.\r
 */\r
export function SearchSuggestions({\r
  label,\r
  value,\r
  onChange,\r
  onSearch,\r
  suggestions,\r
  placeholder,\r
  submitLabel = "검색",\r
}: SearchSuggestionsProps) {\r
  const id = useId();\r
  const listId = \`\${id}-list\`;\r
  const [open, setOpen] = useState(false);\r
  const [active, setActive] = useState(-1);\r
  const query = value.trim();\r
  const shown = open && query !== "" && suggestions.length > 0;\r
\r
  function run(term: string) {\r
    if (term.trim() === "") return;\r
    onChange(term);\r
    onSearch(term);\r
    setOpen(false);\r
    setActive(-1);\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {\r
    if (event.nativeEvent.isComposing) return;\r
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && suggestions.length > 0) {\r
      event.preventDefault();\r
      setOpen(true);\r
      const delta = event.key === "ArrowDown" ? 1 : -1;\r
      setActive((current) => {\r
        const next = current + delta;\r
        return next < -1 ? suggestions.length - 1 : next >= suggestions.length ? -1 : next;\r
      });\r
    } else if (event.key === "Escape") {\r
      setOpen(false);\r
      setActive(-1);\r
    }\r
  }\r
\r
  function handleSubmit(event: FormEvent) {\r
    event.preventDefault();\r
    run(shown && active >= 0 ? (suggestions[active] ?? value) : value);\r
  }\r
\r
  return (\r
    <form role="search" onSubmit={handleSubmit} className="relative">\r
      <div className="flex gap-2">\r
        <input\r
          role="combobox"\r
          aria-label={label}\r
          aria-expanded={shown}\r
          aria-controls={listId}\r
          aria-autocomplete="list"\r
          aria-activedescendant={shown && active >= 0 ? \`\${id}-option-\${active}\` : undefined}\r
          autoComplete="off"\r
          value={value}\r
          placeholder={placeholder}\r
          onChange={(event) => {\r
            onChange(event.target.value);\r
            setActive(-1);\r
            setOpen(true);\r
          }}\r
          onFocus={() => setOpen(true)}\r
          onBlur={() => setOpen(false)}\r
          onKeyDown={handleKeyDown}\r
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"\r
        />\r
        <button\r
          type="submit"\r
          className="rounded-lg bg-slate-900 px-3 text-sm font-semibold text-white"\r
        >\r
          {submitLabel}\r
        </button>\r
      </div>\r
      <ul\r
        id={listId}\r
        role="listbox"\r
        aria-label={label}\r
        hidden={!shown}\r
        className="absolute inset-x-0 top-full z-10 mt-1 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"\r
      >\r
        {suggestions.map((suggestion, index) => {\r
          const completes = suggestion.startsWith(query);\r
          return (\r
            <li\r
              key={suggestion}\r
              id={\`\${id}-option-\${index}\`}\r
              role="option"\r
              aria-label={suggestion}\r
              aria-selected={index === active}\r
              onMouseDown={(event) => event.preventDefault()}\r
              onClick={() => run(suggestion)}\r
              onMouseMove={() => setActive(index)}\r
              className="cursor-pointer px-3 py-1.5 text-sm text-slate-700 aria-selected:bg-slate-100"\r
            >\r
              {completes ? (\r
                <>\r
                  {query}\r
                  <b className="font-semibold text-slate-900">{suggestion.slice(query.length)}</b>\r
                </>\r
              ) : (\r
                suggestion\r
              )}\r
            </li>\r
          );\r
        })}\r
      </ul>\r
    </form>\r
  );\r
}\r
`;export{e as default};