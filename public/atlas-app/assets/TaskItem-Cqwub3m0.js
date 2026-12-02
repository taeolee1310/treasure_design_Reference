var e=`import { useId } from "react";\r
\r
export interface TaskItemProps {\r
  readonly label: string;\r
  readonly done: boolean;\r
  readonly onToggle: (done: boolean) => void;\r
}\r
\r
/**\r
 * To-do row whose label gets a line drawn through it, left to right, when checked, and\r
 * fades to grey. The checkbox carries the real state, so the strike is only a visual\r
 * echo; reduced motion draws it at once.\r
 */\r
export function TaskItem({ label, done, onToggle }: TaskItemProps) {\r
  const id = useId();\r
  return (\r
    <div className="flex items-center gap-3 py-2">\r
      <input\r
        id={id}\r
        type="checkbox"\r
        checked={done}\r
        onChange={(event) => onToggle(event.target.checked)}\r
        className="size-5 accent-emerald-600"\r
      />\r
      <label\r
        htmlFor={id}\r
        className={\`relative text-sm transition-colors duration-300 motion-reduce:transition-none \${done ? "text-slate-400" : "text-slate-900"}\`}\r
      >\r
        {label}\r
        <span\r
          aria-hidden="true"\r
          className={\`absolute top-1/2 left-0 h-px w-full origin-left bg-current transition-transform duration-300 ease-out motion-reduce:transition-none \${done ? "scale-x-100" : "scale-x-0"}\`}\r
        />\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};