var e=`import { useId } from "react";\r
\r
export interface SegmentedOption<TValue extends string> {\r
  readonly value: TValue;\r
  readonly label: string;\r
}\r
\r
export interface SegmentedControlProps<TValue extends string> {\r
  readonly label: string;\r
  readonly options: readonly SegmentedOption<TValue>[];\r
  readonly value: TValue;\r
  readonly onValueChange: (value: TValue) => void;\r
  /** Show the group label visually. Hidden labels are still read by screen readers. */\r
  readonly showLabel?: boolean;\r
}\r
\r
/**\r
 * Single choice among 2–5 short options, built on native radio inputs so\r
 * arrow-key navigation and form semantics come from the browser.\r
 */\r
export function SegmentedControl<TValue extends string>({\r
  label,\r
  options,\r
  value,\r
  onValueChange,\r
  showLabel = false,\r
}: SegmentedControlProps<TValue>) {\r
  const name = useId();\r
\r
  return (\r
    <fieldset>\r
      <legend className={showLabel ? "mb-2 text-sm font-medium text-slate-900" : "sr-only"}>\r
        {label}\r
      </legend>\r
      <div className="inline-flex rounded-xl bg-slate-100 p-1">\r
        {options.map((option) => (\r
          <label key={option.value} className="relative">\r
            <input\r
              type="radio"\r
              name={name}\r
              value={option.value}\r
              checked={option.value === value}\r
              onChange={() => onValueChange(option.value)}\r
              className="peer sr-only"\r
            />\r
            <span className="block cursor-pointer rounded-lg px-3.5 py-1.5 text-sm font-medium text-slate-500 transition-colors peer-checked:bg-white peer-checked:text-slate-900 peer-checked:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-slate-900 hover:text-slate-900 motion-reduce:transition-none">\r
              {option.label}\r
            </span>\r
          </label>\r
        ))}\r
      </div>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};