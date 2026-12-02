var e=`import { useId, useState, type ChangeEvent, type FormEvent } from "react";\r
\r
export interface ProfileSetupProps {\r
  readonly onDone: (profile: { name: string; photo: string | null }) => void;\r
  readonly onSkip: () => void;\r
  readonly minLength?: number;\r
  readonly maxLength?: number;\r
  readonly placeholder?: string;\r
  readonly labels?: {\r
    readonly name: string;\r
    readonly photo: string;\r
    readonly done: string;\r
    readonly skip: string;\r
    readonly hint: (min: number, max: number) => string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  name: "닉네임",\r
  photo: "사진 선택",\r
  done: "완료",\r
  skip: "나중에 하기",\r
  hint: (min: number, max: number) => \`\${min}~\${max}자로 정해 주세요\`,\r
};\r
\r
/**\r
 * First profile step: a name and an optional photo. The photo shows the name's first\r
 * letter until one is chosen, the length rule is visible before typing, and 나중에 하기\r
 * lets people start without it.\r
 */\r
export function ProfileSetup({\r
  onDone,\r
  onSkip,\r
  minLength = 2,\r
  maxLength = 12,\r
  placeholder,\r
  labels = DEFAULT_LABELS,\r
}: ProfileSetupProps) {\r
  const id = useId();\r
  const [name, setName] = useState("");\r
  const [photo, setPhoto] = useState<string | null>(null);\r
  const [touched, setTouched] = useState(false);\r
  const trimmed = name.trim();\r
  const valid = trimmed.length >= minLength && trimmed.length <= maxLength;\r
\r
  function pick(event: ChangeEvent<HTMLInputElement>) {\r
    const file = event.target.files?.[0];\r
    if (file) setPhoto(URL.createObjectURL(file));\r
  }\r
\r
  function submit(event: FormEvent) {\r
    event.preventDefault();\r
    setTouched(true);\r
    if (valid) onDone({ name: trimmed, photo });\r
  }\r
\r
  return (\r
    <form onSubmit={submit} noValidate className="grid gap-4">\r
      <div className="flex items-center gap-3">\r
        <span\r
          aria-hidden="true"\r
          className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-slate-200 text-xl font-bold text-slate-600"\r
        >\r
          {photo ? (\r
            <img src={photo} alt="" className="size-full object-cover" />\r
          ) : (\r
            (trimmed[0] ?? "?")\r
          )}\r
        </span>\r
        <label className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 focus-within:ring-2 focus-within:ring-blue-600 hover:bg-slate-50">\r
          {labels.photo}\r
          <input type="file" accept="image/*" onChange={pick} className="sr-only" />\r
        </label>\r
      </div>\r
      <div className="grid gap-1">\r
        <label htmlFor={id} className="text-sm font-medium text-slate-900">\r
          {labels.name}\r
        </label>\r
        <input\r
          id={id}\r
          value={name}\r
          placeholder={placeholder}\r
          maxLength={maxLength}\r
          aria-invalid={touched && !valid}\r
          aria-describedby={\`\${id}-hint\`}\r
          onChange={(event) => setName(event.target.value)}\r
          onBlur={() => setTouched(true)}\r
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm aria-invalid:border-rose-500"\r
        />\r
        <p\r
          id={\`\${id}-hint\`}\r
          className={\`flex justify-between text-xs \${touched && !valid ? "text-rose-600" : "text-slate-500"}\`}\r
        >\r
          <span>{labels.hint(minLength, maxLength)}</span>\r
          <span className="tabular-nums">\r
            {trimmed.length}/{maxLength}\r
          </span>\r
        </p>\r
      </div>\r
      <div className="flex justify-end gap-2">\r
        <button\r
          type="button"\r
          onClick={onSkip}\r
          className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"\r
        >\r
          {labels.skip}\r
        </button>\r
        <button\r
          type="submit"\r
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"\r
        >\r
          {labels.done}\r
        </button>\r
      </div>\r
    </form>\r
  );\r
}\r
`;export{e as default};