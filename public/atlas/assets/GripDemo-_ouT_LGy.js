var e=`import { useState, type KeyboardEvent } from "react";\r
\r
const TASKS = ["장보기", "운동 30분", "회의 준비"];\r
\r
export function GripDemo() {\r
  const [tasks, setTasks] = useState(TASKS);\r
  const [dragging, setDragging] = useState<string | null>(null);\r
  const [message, setMessage] = useState("");\r
\r
  function move(task: string, to: number) {\r
    const target = Math.max(0, Math.min(tasks.length - 1, to));\r
    const next = tasks.filter((item) => item !== task);\r
    next.splice(target, 0, task);\r
    setTasks(next);\r
    setMessage(\`\${task}: \${target + 1}번째\`);\r
  }\r
\r
  function handleKey(event: KeyboardEvent, task: string, index: number) {\r
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {\r
      event.preventDefault();\r
      move(task, index + (event.key === "ArrowUp" ? -1 : 1));\r
    }\r
  }\r
\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-4">\r
      <h3 className="mb-2 text-sm font-bold text-slate-900">오늘 할 일</h3>\r
      <ul className="grid gap-1">\r
        {tasks.map((task, index) => (\r
          <li\r
            key={task}\r
            draggable\r
            onDragStart={() => setDragging(task)}\r
            onDragOver={(event) => event.preventDefault()}\r
            onDrop={() => {\r
              if (dragging) move(dragging, index);\r
              setDragging(null);\r
            }}\r
            className={\`flex items-center gap-2 rounded-lg border px-2 py-2 text-sm \${dragging === task ? "border-blue-400 bg-blue-50" : "border-slate-200 bg-white"}\`}\r
          >\r
            <button\r
              type="button"\r
              aria-label={\`\${task} 순서 바꾸기, 위아래 화살표\`}\r
              onKeyDown={(event) => handleKey(event, task, index)}\r
              className="grid h-7 w-5 cursor-grab place-items-center rounded text-slate-400 hover:bg-slate-100 active:cursor-grabbing"\r
            >\r
              <svg viewBox="0 0 12 18" aria-hidden="true" className="h-4 w-3 fill-current">\r
                {[3, 9, 15].flatMap((y) =>\r
                  [3, 9].map((x) => <circle key={\`\${x}-\${y}\`} cx={x} cy={y} r="1.5" />),\r
                )}\r
              </svg>\r
            </button>\r
            {task}\r
          </li>\r
        ))}\r
      </ul>\r
      <p role="status" className="mt-2 h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};