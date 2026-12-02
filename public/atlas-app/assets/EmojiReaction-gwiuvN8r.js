var e=`import { useState } from "react";\r
\r
export interface Reaction {\r
  readonly emoji: string;\r
  /** Spoken name, e.g. "축하". */\r
  readonly name: string;\r
  readonly count: number;\r
  readonly mine: boolean;\r
}\r
\r
export interface EmojiReactionProps {\r
  readonly reactions: readonly Reaction[];\r
  readonly choices: readonly { readonly emoji: string; readonly name: string }[];\r
  readonly onToggle: (emoji: string) => void;\r
  readonly addLabel?: string;\r
}\r
\r
/**\r
 * Row of reaction chips under a message: each shows its emoji and count, and pressing\r
 * one adds or removes your own. A small picker adds a new one. Chips are toggle\r
 * buttons named like "축하 3명, 나도 반응함".\r
 */\r
export function EmojiReaction({\r
  reactions,\r
  choices,\r
  onToggle,\r
  addLabel = "반응 추가",\r
}: EmojiReactionProps) {\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <div className="relative flex flex-wrap items-center gap-1.5">\r
      {reactions\r
        .filter((reaction) => reaction.count > 0)\r
        .map((reaction) => (\r
          <button\r
            key={reaction.emoji}\r
            type="button"\r
            aria-pressed={reaction.mine}\r
            aria-label={\`\${reaction.name} \${reaction.count}명\`}\r
            onClick={() => onToggle(reaction.emoji)}\r
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-sm aria-pressed:border-blue-500 aria-pressed:bg-blue-50"\r
          >\r
            <span aria-hidden="true">{reaction.emoji}</span>\r
            <span className="text-xs text-slate-700 tabular-nums">{reaction.count}</span>\r
          </button>\r
        ))}\r
      <button\r
        type="button"\r
        aria-expanded={open}\r
        onClick={() => setOpen((value) => !value)}\r
        className="inline-flex size-7 items-center justify-center rounded-full border border-dashed border-slate-300 text-slate-500 hover:bg-slate-50"\r
      >\r
        <span aria-hidden="true">+</span>\r
        <span className="sr-only">{addLabel}</span>\r
      </button>\r
      {open ? (\r
        <div\r
          role="group"\r
          aria-label={addLabel}\r
          onKeyDown={(event) => event.key === "Escape" && setOpen(false)}\r
          className="absolute top-full left-0 z-10 mt-1 flex gap-1 rounded-full bg-white p-1 shadow-lg ring-1 ring-slate-200"\r
        >\r
          {choices.map((choice, index) => (\r
            <button\r
              key={choice.emoji}\r
              type="button"\r
              autoFocus={index === 0}\r
              aria-label={choice.name}\r
              onClick={() => {\r
                onToggle(choice.emoji);\r
                setOpen(false);\r
              }}\r
              className="grid size-8 place-items-center rounded-full text-lg hover:bg-slate-100"\r
            >\r
              <span aria-hidden="true">{choice.emoji}</span>\r
            </button>\r
          ))}\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};