var e=`import { useId } from "react";\r
\r
export interface SetupTask {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly done: boolean;\r
  /** Text of the button that takes people to the task. */\r
  readonly action: string;\r
}\r
\r
export interface SetupChecklistProps {\r
  readonly title: string;\r
  readonly tasks: readonly SetupTask[];\r
  readonly onAction: (id: string) => void;\r
  readonly doneLabel?: string;\r
}\r
\r
/**\r
 * Short list of first things to do with a progress bar. Each open task has a button that\r
 * starts it; finished tasks are checked off but stay in place, so the list does not jump.\r
 */\r
export function SetupChecklist({\r
  title,\r
  tasks,\r
  onAction,\r
  doneLabel = "완료",\r
}: SetupChecklistProps) {\r
  const id = useId();\r
  const done = tasks.filter((task) => task.done).length;\r
  return (\r
    <section aria-labelledby={id} className="rounded-2xl border border-slate-200 bg-white p-4">\r
      <div className="flex items-baseline justify-between">\r
        <h2 id={id} className="text-sm font-semibold text-slate-900">\r
          {title}\r
        </h2>\r
        <span className="text-xs text-slate-600 tabular-nums">\r
          {done} / {tasks.length}\r
        </span>\r
      </div>\r
      <progress\r
        value={done}\r
        max={tasks.length}\r
        aria-label={title}\r
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-emerald-500 [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-emerald-500 [&::-webkit-progress-value]:transition-all"\r
      />\r
      <ul className="mt-3 grid gap-1">\r
        {tasks.map((task) => (\r
          <li key={task.id} className="flex items-center gap-2 rounded-lg px-1 py-1.5">\r
            <span\r
              aria-hidden="true"\r
              className={\`grid size-5 shrink-0 place-items-center rounded-full border text-[11px] \${task.done ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300"}\`}\r
            >\r
              {task.done ? "✓" : ""}\r
            </span>\r
            <span\r
              className={\`flex-1 text-sm \${task.done ? "text-slate-400 line-through" : "text-slate-800"}\`}\r
            >\r
              {task.label}\r
              {task.done ? <span className="sr-only"> ({doneLabel})</span> : null}\r
            </span>\r
            {task.done ? null : (\r
              <button\r
                type="button"\r
                onClick={() => onAction(task.id)}\r
                className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-700 hover:bg-slate-50"\r
              >\r
                {task.action}\r
              </button>\r
            )}\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};