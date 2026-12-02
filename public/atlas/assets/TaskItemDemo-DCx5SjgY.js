var e=`import { useState } from "react";\r
import { TaskItem } from "@/shared/ui/patterns/completed-task-strikethrough/TaskItem";\r
\r
const TASKS = ["우유 사기", "택배 보내기", "운동 30분"];\r
\r
export function TaskItemDemo() {\r
  const [done, setDone] = useState<ReadonlySet<string>>(new Set(["우유 사기"]));\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-5">\r
      <div className="flex items-baseline justify-between">\r
        <h3 className="text-base font-bold text-slate-900">오늘 할 일</h3>\r
        <span className="text-xs text-slate-600 tabular-nums">\r
          완료 {done.size}/{TASKS.length}\r
        </span>\r
      </div>\r
      <ul className="mt-2 divide-y divide-slate-100">\r
        {TASKS.map((task) => (\r
          <li key={task}>\r
            <TaskItem\r
              label={task}\r
              done={done.has(task)}\r
              onToggle={(checked) =>\r
                setDone((current) => {\r
                  const next = new Set(current);\r
                  if (checked) next.add(task);\r
                  else next.delete(task);\r
                  return next;\r
                })\r
              }\r
            />\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};