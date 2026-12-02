var e=`import { useId, useState } from "react";\r
\r
export interface PrivacyOption {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly description: string;\r
}\r
\r
export interface PrivacyToggle {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly checked: boolean;\r
}\r
\r
export interface PrivacySettingsProps {\r
  readonly visibility: readonly PrivacyOption[];\r
  readonly value: string;\r
  readonly onVisibilityChange: (id: string) => void;\r
  readonly toggles: readonly PrivacyToggle[];\r
  readonly onToggle: (id: string, checked: boolean) => void;\r
  readonly onRequestData: () => void;\r
  readonly labels?: {\r
    readonly visibility: string;\r
    readonly data: string;\r
    readonly request: string;\r
    readonly requested: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  visibility: "프로필 공개 범위",\r
  data: "내 데이터",\r
  request: "내 데이터 내려받기 요청",\r
  requested: "요청을 받았어요. 준비되면 메일로 알려 드려요",\r
};\r
\r
/**\r
 * Who can see what, and what is kept: visibility as radio cards that say what each\r
 * level means, switches for data use, and a way to get a copy of one's own data.\r
 */\r
export function PrivacySettings({\r
  visibility,\r
  value,\r
  onVisibilityChange,\r
  toggles,\r
  onToggle,\r
  onRequestData,\r
  labels = DEFAULT_LABELS,\r
}: PrivacySettingsProps) {\r
  const name = useId();\r
  const [requested, setRequested] = useState(false);\r
  return (\r
    <div className="grid gap-4 text-sm">\r
      <fieldset className="grid gap-1.5">\r
        <legend className="mb-1 font-semibold text-slate-900">{labels.visibility}</legend>\r
        {visibility.map((option) => (\r
          <label\r
            key={option.id}\r
            className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 px-3 py-2 has-checked:border-slate-900"\r
          >\r
            <input\r
              type="radio"\r
              name={name}\r
              checked={value === option.id}\r
              onChange={() => onVisibilityChange(option.id)}\r
              className="mt-0.5"\r
            />\r
            <span>\r
              <span className="block text-slate-900">{option.label}</span>\r
              <span className="text-xs text-slate-500">{option.description}</span>\r
            </span>\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid gap-1.5">\r
        {toggles.map((toggle) => (\r
          <label key={toggle.id} className="flex items-center justify-between gap-3">\r
            <span className="text-slate-800">{toggle.label}</span>\r
            <input\r
              type="checkbox"\r
              role="switch"\r
              checked={toggle.checked}\r
              onChange={(event) => onToggle(toggle.id, event.target.checked)}\r
              className="size-4 accent-slate-900"\r
            />\r
          </label>\r
        ))}\r
      </div>\r
      <div className="grid gap-1 border-t border-slate-100 pt-3">\r
        <p className="font-semibold text-slate-900">{labels.data}</p>\r
        <button\r
          type="button"\r
          disabled={requested}\r
          onClick={() => {\r
            onRequestData();\r
            setRequested(true);\r
          }}\r
          className="justify-self-start rounded-lg border border-slate-300 px-3 py-1.5 disabled:text-slate-400"\r
        >\r
          {labels.request}\r
        </button>\r
        <p role="status" className="min-h-4 text-xs text-slate-600">\r
          {requested ? labels.requested : ""}\r
        </p>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};