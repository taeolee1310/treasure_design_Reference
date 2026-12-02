var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";\r
\r
export interface GanttTask {\r
  readonly id: string;\r
  readonly name: string;\r
  /** Planned first day, counted from 0. */\r
  readonly start: number;\r
  /** Length in days. */\r
  readonly days: number;\r
  /** Task that has to finish before this one starts. */\r
  readonly after?: string;\r
}\r
\r
export interface ScheduledTask extends GanttTask {\r
  /** Days this task was pushed later than planned. */\r
  readonly shift: number;\r
}\r
\r
export interface GanttChartLabels {\r
  readonly title: string;\r
  /** Accessible name of a bar's end handle, e.g. (task) => \`\${task} 기간\`. */\r
  readonly resize: (taskName: string) => string;\r
  /** Readable date of a day index. */\r
  readonly day: (index: number) => string;\r
  readonly status: (summary: { lastDay: number; pushed: readonly ScheduledTask[] }) => string;\r
  readonly table: string;\r
  readonly task: string;\r
  readonly period: string;\r
}\r
\r
export interface GanttChartProps {\r
  readonly tasks: readonly GanttTask[];\r
  /** Number of day columns on the timeline. */\r
  readonly span: number;\r
  readonly labels: GanttChartLabels;\r
}\r
\r
/**\r
 * Forward pass over finish-to-start links: a task starts on its planned day, or the day after\r
 * the task it waits for ends, whichever is later. Shortening a task lets the followers move\r
 * back toward their plan, never earlier.\r
 */\r
export function schedule(tasks: readonly GanttTask[]): ScheduledTask[] {\r
  const ends = new Map<string, number>();\r
  return tasks.map((task) => {\r
    const ready = task.after === undefined ? 0 : (ends.get(task.after) ?? 0) + 1;\r
    const start = Math.max(task.start, ready);\r
    ends.set(task.id, start + task.days - 1);\r
    return { ...task, start, shift: start - task.start };\r
  });\r
}\r
\r
/** Index of the last day any task occupies. */\r
export function lastDayOf(rows: readonly GanttTask[]) {\r
  return Math.max(...rows.map((row) => row.start + row.days - 1));\r
}\r
\r
const ROW = 28;\r
const NAME = 56;\r
\r
/**\r
 * Timeline of tasks as bars. Dragging a bar's end, or pressing ←/→ on its handle, changes\r
 * its length; tasks linked after it move with it, and the status line says which moved and\r
 * when the plan now ends. A bar stops growing once a linked task would run past the timeline. A table lists every start and end for screen readers.\r
 */\r
export function GanttChart({ tasks, span, labels }: GanttChartProps) {\r
  const [lengths, setLengths] = useState(() => new Map(tasks.map((task) => [task.id, task.days])));\r
  const track = useRef<HTMLDivElement>(null);\r
  const drag = useRef<{ id: string; x: number; days: number } | null>(null);\r
  const rows = schedule(\r
    tasks.map((task) => ({ ...task, days: lengths.get(task.id) ?? task.days })),\r
  );\r
  const lastDay = lastDayOf(rows);\r
  const pushed = rows.filter((row) => row.shift > 0);\r
\r
  function setLength(id: string, days: number) {\r
    setLengths((current) => {\r
      const fits = (length: number) =>\r
        lastDayOf(\r
          schedule(\r
            tasks.map((task) => ({\r
              ...task,\r
              days: task.id === id ? length : (current.get(task.id) ?? task.days),\r
            })),\r
          ),\r
        ) < span;\r
      // Grow only as far as every linked task still ends inside the timeline.\r
      let length = Math.max(1, days);\r
      while (length > 1 && !fits(length)) length -= 1;\r
      return new Map(current).set(id, length);\r
    });\r
  }\r
\r
  function dayWidth() {\r
    return (track.current?.offsetWidth ?? span * 12) / span;\r
  }\r
\r
  function handlePointerDown(event: PointerEvent<HTMLButtonElement>, row: ScheduledTask) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
    drag.current = { id: row.id, x: event.clientX, days: row.days };\r
  }\r
\r
  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {\r
    if (!drag.current) return;\r
    const delta = Math.round((event.clientX - drag.current.x) / dayWidth());\r
    setLength(drag.current.id, drag.current.days + delta);\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, row: ScheduledTask) {\r
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;\r
    if (!delta) return;\r
    event.preventDefault();\r
    setLength(row.id, row.days + delta);\r
  }\r
\r
  return (\r
    <figure className="text-sm">\r
      <figcaption className="font-semibold text-slate-900">{labels.title}</figcaption>\r
      <div className="mt-2 flex text-[10px] text-slate-500 tabular-nums" aria-hidden="true">\r
        <span style={{ width: NAME }} className="shrink-0" />\r
        <div className="relative h-3 flex-1">\r
          {Array.from({ length: span }, (_, index) =>\r
            index % 5 === 0 ? (\r
              <span key={index} className="absolute" style={{ left: \`\${(index / span) * 100}%\` }}>\r
                {labels.day(index)}\r
              </span>\r
            ) : null,\r
          )}\r
        </div>\r
      </div>\r
      <ol className="mt-1 space-y-1">\r
        {rows.map((row) => (\r
          <li key={row.id} className="flex items-center" style={{ height: ROW }}>\r
            <span style={{ width: NAME }} className="shrink-0 truncate text-xs text-slate-700">\r
              {row.name}\r
            </span>\r
            <div\r
              ref={row === rows[0] ? track : undefined}\r
              className="relative h-full flex-1 rounded bg-slate-50"\r
              style={{\r
                backgroundImage: "linear-gradient(90deg, #e2e8f0 1px, transparent 1px)",\r
                backgroundSize: \`\${(5 / span) * 100}% 100%\`,\r
              }}\r
            >\r
              <div\r
                className={\`absolute top-1.5 bottom-1.5 rounded transition-[left,width] duration-150 motion-reduce:transition-none \${row.shift > 0 ? "bg-amber-500" : "bg-blue-600"}\`}\r
                style={{\r
                  left: \`\${(row.start / span) * 100}%\`,\r
                  width: \`\${(row.days / span) * 100}%\`,\r
                }}\r
              >\r
                <button\r
                  type="button"\r
                  aria-label={\`\${labels.resize(row.name)}, \${row.days}일\`}\r
                  onPointerDown={(event) => handlePointerDown(event, row)}\r
                  onPointerMove={handlePointerMove}\r
                  onPointerUp={() => (drag.current = null)}\r
                  onKeyDown={(event) => handleKeyDown(event, row)}\r
                  className="absolute top-0 -right-1 bottom-0 w-3 cursor-ew-resize touch-none rounded-r after:absolute after:inset-y-1 after:left-1 after:w-0.5 after:rounded after:bg-white/80 focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:outline-none"\r
                />\r
              </div>\r
            </div>\r
          </li>\r
        ))}\r
      </ol>\r
      <p role="status" className="mt-2 min-h-5 text-xs text-slate-700">\r
        {labels.status({ lastDay, pushed })}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{labels.table}</summary>\r
        <table className="mt-1 w-full text-left tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="font-normal">\r
                {labels.task}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {labels.period}\r
              </th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {rows.map((row) => (\r
              <tr key={row.id}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {row.name}\r
                </th>\r
                <td>\r
                  {labels.day(row.start)} – {labels.day(row.start + row.days - 1)}\r
                </td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};