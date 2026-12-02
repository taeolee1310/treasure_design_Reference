var e=`import { useId } from "react";\r
\r
export interface ColorOption {\r
  readonly value: string;\r
  /** Spoken name, e.g. "파랑". */\r
  readonly name: string;\r
}\r
\r
export interface ColorPickerProps {\r
  readonly label: string;\r
  readonly colors: readonly ColorOption[];\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  readonly customLabel?: string;\r
}\r
\r
/**\r
 * A row of preset swatches (native radios, so each colour has a name and arrow keys\r
 * work) plus the browser's colour input for anything else. The chosen value is shown\r
 * as text, so the choice never depends on seeing the colour.\r
 */\r
export function ColorPicker({\r
  label,\r
  colors,\r
  value,\r
  onChange,\r
  customLabel = "직접 고르기",\r
}: ColorPickerProps) {\r
  const name = useId();\r
  const isPreset = colors.some((color) => color.value.toLowerCase() === value.toLowerCase());\r
  return (\r
    <fieldset>\r
      <legend className="text-sm font-medium text-slate-800">{label}</legend>\r
      <div className="mt-2 flex flex-wrap items-center gap-2">\r
        {colors.map((color) => (\r
          <label key={color.value} className="relative cursor-pointer" title={color.name}>\r
            <input\r
              type="radio"\r
              name={name}\r
              value={color.value}\r
              checked={value.toLowerCase() === color.value.toLowerCase()}\r
              onChange={() => onChange(color.value)}\r
              aria-label={color.name}\r
              className="peer sr-only"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="block size-8 rounded-full ring-1 ring-slate-900/10 ring-offset-2 peer-checked:ring-2 peer-checked:ring-slate-900 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600"\r
              style={{ backgroundColor: color.value }}\r
            />\r
          </label>\r
        ))}\r
        <label className="flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 py-1 pr-3 pl-1 text-xs text-slate-700 has-focus-visible:ring-2 has-focus-visible:ring-blue-600">\r
          <input\r
            type="color"\r
            value={value}\r
            onChange={(event) => onChange(event.target.value)}\r
            className={\`size-6 cursor-pointer rounded-full border-0 bg-transparent p-0 \${isPreset ? "" : "ring-2 ring-slate-900"}\`}\r
          />\r
          {customLabel}\r
        </label>\r
      </div>\r
      <p className="mt-2 font-mono text-xs text-slate-500">{value.toUpperCase()}</p>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};