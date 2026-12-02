var e=`import type { ButtonHTMLAttributes } from "react";\r
\r
export type ButtonVariant = "primary" | "secondary" | "text";\r
export type ButtonSize = "sm" | "md";\r
\r
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {\r
  readonly variant?: ButtonVariant;\r
  readonly size?: ButtonSize;\r
}\r
\r
const variants: Record<ButtonVariant, string> = {\r
  primary: "bg-slate-900 text-white hover:bg-slate-700 active:bg-slate-800",\r
  secondary:\r
    "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 active:bg-slate-100",\r
  text: "text-slate-700 underline-offset-2 hover:bg-slate-100 hover:underline active:bg-slate-200",\r
};\r
\r
const sizes: Record<ButtonSize, string> = {\r
  sm: "h-8 px-3 text-xs",\r
  md: "h-10 px-4 text-sm",\r
};\r
\r
/**\r
 * Button with three levels of emphasis. Use one primary button per area for the main\r
 * action, secondary for the alternatives, text for low-stakes ones. Hover, pressed and\r
 * keyboard focus each look different; the focus ring only shows for keyboard use.\r
 */\r
export function Button({\r
  variant = "primary",\r
  size = "md",\r
  type = "button",\r
  className = "",\r
  ...props\r
}: ButtonProps) {\r
  return (\r
    <button\r
      type={type}\r
      className={\`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold transition-[background-color,transform] duration-100 select-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none motion-reduce:active:scale-100 \${variants[variant]} \${sizes[size]} \${className}\`}\r
      {...props}\r
    />\r
  );\r
}\r
`;export{e as default};