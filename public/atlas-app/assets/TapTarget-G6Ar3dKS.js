var e=`import type { ButtonHTMLAttributes, ReactNode } from "react";\r
\r
export interface TapTargetProps extends ButtonHTMLAttributes<HTMLButtonElement> {\r
  readonly children: ReactNode;\r
  /** Show the real hit area (for design reviews). */\r
  readonly showArea?: boolean;\r
}\r
\r
/**\r
 * Small visible control with a hit area of at least 44×44 px (WCAG 2.5.8 asks for 24,\r
 * platform guides for 44–48). The visible part can stay small; the padding makes the\r
 * target. Pressed feedback appears immediately on touch.\r
 */\r
export function TapTarget({\r
  children,\r
  showArea = false,\r
  className = "",\r
  type = "button",\r
  ...props\r
}: TapTargetProps) {\r
  return (\r
    <button\r
      type={type}\r
      className={\`relative grid min-h-11 min-w-11 touch-manipulation place-items-center rounded-lg active:bg-slate-200 \${showArea ? "outline-2 outline-rose-400 outline-dashed" : ""} \${className}\`}\r
      {...props}\r
    >\r
      {children}\r
    </button>\r
  );\r
}\r
`;export{e as default};