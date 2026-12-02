var e=`import { useEffect, useRef } from "react";\r
\r
interface CheckboxProps {\r
  readonly label: string;\r
  readonly checked: boolean;\r
  readonly mixed?: boolean;\r
  readonly disabled?: boolean;\r
  readonly onCheckedChange: (checked: boolean) => void;\r
}\r
\r
export function Checkbox({\r
  label,\r
  checked,\r
  mixed = false,\r
  disabled,\r
  onCheckedChange,\r
}: CheckboxProps) {\r
  const input = useRef<HTMLInputElement>(null);\r
  useEffect(() => {\r
    if (input.current) input.current.indeterminate = mixed;\r
  }, [mixed]);\r
\r
  return (\r
    <label className="inline-flex w-fit items-center gap-2 text-sm text-slate-800">\r
      <input\r
        ref={input}\r
        type="checkbox"\r
        checked={checked}\r
        disabled={disabled}\r
        onChange={(event) => onCheckedChange(event.currentTarget.checked)}\r
        className="size-4 accent-blue-700"\r
      />\r
      {label}\r
    </label>\r
  );\r
}\r
`;export{e as default};