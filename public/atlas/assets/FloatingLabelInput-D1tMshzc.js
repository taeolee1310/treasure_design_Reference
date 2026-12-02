var e=`import { useId, type InputHTMLAttributes } from "react";\r
\r
export interface FloatingLabelInputProps extends Omit<\r
  InputHTMLAttributes<HTMLInputElement>,\r
  "id" | "placeholder" | "className"\r
> {\r
  readonly label: string;\r
}\r
\r
/**\r
 * Input whose label sits inside the box and moves up on focus or once there is a value.\r
 * It is still a real <label>, always visible, so it never disappears like a placeholder.\r
 * Pure CSS: the input keeps a blank placeholder and \`:placeholder-shown\` tells empty apart.\r
 */\r
export function FloatingLabelInput({ label, ...inputProps }: FloatingLabelInputProps) {\r
  const id = useId();\r
  return (\r
    <div className="relative">\r
      <input\r
        id={id}\r
        placeholder=" "\r
        className="peer block h-12 w-full rounded-lg border border-slate-300 bg-white px-3 pt-4 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"\r
        {...inputProps}\r
      />\r
      <label\r
        htmlFor={id}\r
        className="pointer-events-none absolute top-1.5 left-3 origin-left text-xs text-slate-500 transition-all duration-150 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-blue-700 motion-reduce:transition-none"\r
      >\r
        {label}\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};