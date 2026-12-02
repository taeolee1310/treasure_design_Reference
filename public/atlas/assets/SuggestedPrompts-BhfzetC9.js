var e=`export interface SuggestedPromptsProps {\r
  readonly label: string;\r
  readonly prompts: readonly string[];\r
  readonly onPick: (prompt: string) => void;\r
}\r
\r
/**\r
 * A few example questions shown while the conversation is empty. Each is a button\r
 * that asks it right away, so people learn what the assistant is good at by trying.\r
 */\r
export function SuggestedPrompts({ label, prompts, onPick }: SuggestedPromptsProps) {\r
  return (\r
    <section aria-label={label}>\r
      <ul className="grid gap-2">\r
        {prompts.map((prompt) => (\r
          <li key={prompt}>\r
            <button\r
              type="button"\r
              onClick={() => onPick(prompt)}\r
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-800 hover:border-slate-300 hover:bg-slate-50"\r
            >\r
              {prompt}\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};