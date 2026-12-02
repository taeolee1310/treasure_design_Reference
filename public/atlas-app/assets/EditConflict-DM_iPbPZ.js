var e=`import { useId, useState } from "react";\r
\r
export interface ConflictField {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
type Values = Readonly<Record<string, string>>;\r
\r
export interface EditConflictLabels {\r
  readonly save: string;\r
  readonly saveResolved: string;\r
  /** Why saving stopped, e.g. (author) => \`\${author}님이 먼저 저장했어요\`. */\r
  readonly conflict: (author: string) => string;\r
  readonly mine: string;\r
  readonly theirs: (author: string) => string;\r
  /** Fields taken from the other person without asking. */\r
  readonly merged: (fieldLabels: readonly string[], author: string) => string;\r
  readonly saved: (version: number) => string;\r
}\r
\r
export interface EditConflictProps {\r
  readonly fields: readonly ConflictField[];\r
  /** The version this person started editing from. */\r
  readonly base: Values;\r
  /** Values already typed when the form opens; defaults to \`base\`. */\r
  readonly initialDraft?: Values;\r
  /** What someone else saved in the meantime. */\r
  readonly theirs: Values;\r
  readonly theirAuthor: string;\r
  readonly theirVersion: number;\r
  readonly labels: EditConflictLabels;\r
  readonly onSave?: (values: Values) => void;\r
}\r
\r
/** Fields both sides changed differently, and fields only the other side changed. */\r
export function splitChanges(\r
  fields: readonly ConflictField[],\r
  base: Values,\r
  mine: Values,\r
  theirs: Values,\r
) {\r
  const conflicts = fields.filter(\r
    ({ id }) => mine[id] !== base[id] && theirs[id] !== base[id] && mine[id] !== theirs[id],\r
  );\r
  const merged = fields.filter(({ id }) => mine[id] === base[id] && theirs[id] !== base[id]);\r
  return { conflicts, merged };\r
}\r
\r
/**\r
 * Three-way merge of a form: compares the version the edit started from with this person's\r
 * draft and with what someone else saved since. Fields only one side changed merge on their\r
 * own; fields both changed differently stop the save and ask which to keep, showing both\r
 * values side by side in place of the form. The draft is never thrown away.\r
 */\r
export function EditConflict({\r
  fields,\r
  base,\r
  initialDraft = base,\r
  theirs,\r
  theirAuthor,\r
  theirVersion,\r
  labels,\r
  onSave,\r
}: EditConflictProps) {\r
  const id = useId();\r
  const [draft, setDraft] = useState<Values>(initialDraft);\r
  const [remote, setRemote] = useState({ base, theirs, version: theirVersion });\r
  const [choices, setChoices] = useState<Record<string, "mine" | "theirs">>({});\r
  const [phase, setPhase] = useState<"edit" | "conflict">("edit");\r
  const [message, setMessage] = useState("");\r
  const { conflicts, merged } = splitChanges(fields, remote.base, draft, remote.theirs);\r
  const ready = conflicts.every(({ id: field }) => choices[field]);\r
\r
  function commit() {\r
    const result = Object.fromEntries(\r
      fields.map(({ id: field }) => {\r
        const taken = merged.some((item) => item.id === field) || choices[field] === "theirs";\r
        return [field, taken ? (remote.theirs[field] ?? "") : (draft[field] ?? "")];\r
      }),\r
    );\r
    const version = remote.version + 1;\r
    setDraft(result);\r
    setRemote({ base: result, theirs: result, version });\r
    setChoices({});\r
    setPhase("edit");\r
    setMessage(labels.saved(version));\r
    onSave?.(result);\r
  }\r
\r
  return (\r
    <form\r
      className="space-y-3 text-sm"\r
      onSubmit={(event) => {\r
        event.preventDefault();\r
        if (phase === "edit" && conflicts.length) {\r
          setPhase("conflict");\r
          setMessage("");\r
        } else if (ready) commit();\r
      }}\r
    >\r
      {phase === "edit"\r
        ? fields.map((field) => (\r
            <label key={field.id} className="grid gap-1 text-xs text-slate-500">\r
              {field.label}\r
              <input\r
                value={draft[field.id] ?? ""}\r
                onChange={(event) => {\r
                  setDraft({ ...draft, [field.id]: event.target.value });\r
                  setMessage("");\r
                }}\r
                className="rounded-md border border-slate-300 px-2 py-1.5 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              />\r
            </label>\r
          ))\r
        : null}\r
\r
      {phase === "conflict" ? (\r
        <div className="space-y-2 rounded-lg border border-amber-300 bg-amber-50 p-2.5">\r
          <p className="text-xs font-medium text-amber-900">{labels.conflict(theirAuthor)}</p>\r
          {conflicts.map((field) => (\r
            <fieldset key={field.id}>\r
              <legend className="mb-1 text-xs text-slate-600">{field.label}</legend>\r
              <div className="grid grid-cols-2 gap-1.5">\r
                {(["mine", "theirs"] as const).map((side) => (\r
                  <label\r
                    key={side}\r
                    className="cursor-pointer rounded-md border border-amber-200 bg-white p-1.5 has-checked:border-slate-900 has-checked:ring-1 has-checked:ring-slate-900 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
                  >\r
                    <input\r
                      type="radio"\r
                      name={\`\${id}-\${field.id}\`}\r
                      checked={choices[field.id] === side}\r
                      onChange={() => setChoices({ ...choices, [field.id]: side })}\r
                      className="sr-only"\r
                    />\r
                    <span className="block text-[11px] text-slate-500">\r
                      {side === "mine" ? labels.mine : labels.theirs(theirAuthor)}\r
                    </span>\r
                    <span className="block font-medium text-slate-900">\r
                      {side === "mine" ? draft[field.id] : remote.theirs[field.id]}\r
                    </span>\r
                  </label>\r
                ))}\r
              </div>\r
            </fieldset>\r
          ))}\r
          {merged.length ? (\r
            <p className="text-xs text-slate-600">\r
              {labels.merged(\r
                merged.map((field) => field.label),\r
                theirAuthor,\r
              )}\r
            </p>\r
          ) : null}\r
        </div>\r
      ) : null}\r
\r
      <div className="flex items-center justify-between gap-2">\r
        <p role="status" className="text-xs text-emerald-700">\r
          {message}\r
        </p>\r
        <button\r
          type="submit"\r
          disabled={phase === "conflict" && !ready}\r
          className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"\r
        >\r
          {phase === "conflict" ? labels.saveResolved : labels.save}\r
        </button>\r
      </div>\r
    </form>\r
  );\r
}\r
`;export{e as default};