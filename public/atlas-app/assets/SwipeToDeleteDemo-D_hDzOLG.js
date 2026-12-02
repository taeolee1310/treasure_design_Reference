var e=`import { useState } from "react";\r
import { SwipeToDelete } from "@/shared/ui/patterns/swipe-to-delete/SwipeToDelete";\r
\r
const TASKS = ["회의록 정리", "장보기", "운동 30분"];\r
\r
export function SwipeToDeleteDemo() {\r
  const [tasks, setTasks] = useState<readonly string[]>(TASKS);\r
  const [removed, setRemoved] = useState<{ task: string; index: number } | null>(null);\r
\r
  function remove(task: string) {\r
    setRemoved({ task, index: tasks.indexOf(task) });\r
    setTasks((current) => current.filter((item) => item !== task));\r
  }\r
\r
  function undo() {\r
    if (!removed) return;\r
    setTasks((current) => current.toSpliced(removed.index, 0, removed.task));\r
    setRemoved(null);\r
  }\r
\r
  return (\r
    <section className="w-full max-w-xs">\r
      <h2 className="mb-2 text-sm font-semibold text-slate-900">할 일</h2>\r
      <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200">\r
        {tasks.map((task) => (\r
          <li key={task}>\r
            <SwipeToDelete\r
              deleteLabel={\`\${task} 삭제\`}\r
              actionText="삭제"\r
              onDelete={() => remove(task)}\r
            >\r
              <p className="px-3 py-3 text-sm text-slate-800">{task}</p>\r
            </SwipeToDelete>\r
          </li>\r
        ))}\r
      </ul>\r
      <p\r
        role="status"\r
        className="mt-2 flex h-8 items-center justify-between rounded-lg px-3 text-xs data-[on=true]:bg-slate-900 data-[on=true]:text-white"\r
        data-on={removed !== null}\r
      >\r
        {removed ? (\r
          <>\r
            <span>\r
              <strong>{removed.task}</strong> 삭제됨\r
            </span>\r
            <button type="button" onClick={undo} className="font-semibold text-sky-300">\r
              되돌리기\r
            </button>\r
          </>\r
        ) : null}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};