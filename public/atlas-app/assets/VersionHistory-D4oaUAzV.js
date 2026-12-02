var e=`import { useId } from "react";\r
\r
export interface Version {\r
  readonly id: string;\r
  /** When it was saved, already formatted. */\r
  readonly time: string;\r
  readonly author: string;\r
  readonly summary: string;\r
  readonly body: string;\r
}\r
\r
export interface VersionHistoryProps {\r
  /** Newest first; the first one is the current version. */\r
  readonly versions: readonly Version[];\r
  readonly value: string;\r
  readonly onSelect: (id: string) => void;\r
  readonly onRestore: (id: string) => void;\r
  readonly labels?: {\r
    readonly title: string;\r
    readonly current: string;\r
    readonly restore: string;\r
    readonly note: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  title: "버전 기록",\r
  current: "지금 버전",\r
  restore: "이 버전으로 되돌리기",\r
  note: "되돌려도 지금 내용은 기록에 남아요",\r
};\r
\r
/**\r
 * Saved versions, newest first, with who changed what. Picking one previews it; restoring\r
 * adds a new version on top instead of erasing the ones after it.\r
 */\r
export function VersionHistory({\r
  versions,\r
  value,\r
  onSelect,\r
  onRestore,\r
  labels = DEFAULT_LABELS,\r
}: VersionHistoryProps) {\r
  const name = useId();\r
  const chosen = versions.find((version) => version.id === value) ?? versions[0];\r
  const isCurrent = chosen?.id === versions[0]?.id;\r
  return (\r
    <div className="grid gap-3 text-sm">\r
      <fieldset className="grid gap-1">\r
        <legend className="mb-1 font-semibold text-slate-900">{labels.title}</legend>\r
        {versions.map((version, index) => (\r
          <label\r
            key={version.id}\r
            className="flex cursor-pointer gap-2 rounded-lg border border-transparent px-2 py-1.5 has-checked:border-slate-300 has-checked:bg-slate-50"\r
          >\r
            <input\r
              type="radio"\r
              name={name}\r
              value={version.id}\r
              checked={version.id === chosen?.id}\r
              onChange={() => onSelect(version.id)}\r
              className="mt-1"\r
            />\r
            <span className="grid flex-1">\r
              <span className="text-slate-900">\r
                {version.time}\r
                {index === 0 ? (\r
                  <span className="ml-1.5 rounded bg-slate-900 px-1 text-[10px] text-white">\r
                    {labels.current}\r
                  </span>\r
                ) : null}\r
              </span>\r
              <span className="text-xs text-slate-500">\r
                {version.author} · {version.summary}\r
              </span>\r
            </span>\r
          </label>\r
        ))}\r
      </fieldset>\r
      {chosen ? (\r
        <div className="grid gap-2 rounded-xl border border-slate-200 p-3">\r
          <p className="whitespace-pre-line text-slate-700">{chosen.body}</p>\r
          {isCurrent ? null : (\r
            <>\r
              <button\r
                type="button"\r
                onClick={() => onRestore(chosen.id)}\r
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white"\r
              >\r
                {labels.restore}\r
              </button>\r
              <p className="text-xs text-slate-500">{labels.note}</p>\r
            </>\r
          )}\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};