var e=`import { useId, type ButtonHTMLAttributes, type ReactNode } from "react";\r
\r
export interface IconButtonProps extends Omit<\r
  ButtonHTMLAttributes<HTMLButtonElement>,\r
  "aria-label" | "children"\r
> {\r
  /** Accessible name and tooltip text, e.g. "공유". */\r
  readonly label: string;\r
  readonly icon: ReactNode;\r
}\r
\r
/**\r
 * Button with only an icon. The label is its accessible name and also appears as a\r
 * tooltip on hover and keyboard focus, so sighted users can check what it does too.\r
 * The hit area stays 40×40 even when the icon is small.\r
 */\r
export function IconButton({\r
  label,\r
  icon,\r
  type = "button",\r
  className = "",\r
  ...props\r
}: IconButtonProps) {\r
  const tipId = useId();\r
  return (\r
    <span className="group relative inline-flex">\r
      <button\r
        type={type}\r
        aria-label={label}\r
        aria-describedby={tipId}\r
        className={\`grid size-10 place-items-center rounded-full text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none active:bg-slate-200 \${className}\`}\r
        {...props}\r
      >\r
        <span aria-hidden="true" className="size-5">\r
          {icon}\r
        </span>\r
      </button>\r
      <span\r
        id={tipId}\r
        role="tooltip"\r
        className="pointer-events-none absolute top-full left-1/2 z-10 mt-1 -translate-x-1/2 rounded-md bg-slate-900 px-2 py-1 text-xs whitespace-nowrap text-white opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none"\r
      >\r
        {label}\r
      </span>\r
    </span>\r
  );\r
}\r
`;export{e as default};