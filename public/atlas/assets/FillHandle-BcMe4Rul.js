var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";\r
\r
export interface FillHandleProps {\r
  readonly caption: string;\r
  readonly columns: readonly string[];\r
  readonly rowLabel: string;\r
  readonly initialValues: readonly (number | null)[];\r
  /** Index of the last cell of the starting selection; the selection begins at the first cell. */\r
  readonly selectionEnd: number;\r
  /** Accessible name of the handle, including how to use it from the keyboard. */\r
  readonly handleLabel: string;\r
  /** Status before anything is filled, e.g. a hint. */\r
  readonly idleMessage: string;\r
  /** Status after filling, e.g. (values) => \`\${values.length}칸에 \${values.join(", ")} 채움\`. */\r
  readonly filledMessage: (filled: readonly number[]) => string;\r
  readonly onChange?: (values: readonly (number | null)[]) => void;\r
}\r
\r
/** Continues the series in the selection: the step between its last two numbers, or a copy. */\r
function seriesValue(values: readonly (number | null)[], end: number, index: number) {\r
  const last = values[end] ?? 0;\r
  const previous = end > 0 ? values[end - 1] : null;\r
  const step = previous === null || previous === undefined ? 0 : last - previous;\r
  return last + step * (index - end);\r
}\r
\r
/**\r
 * Spreadsheet row with a fill handle on the selection's corner. Dragging the handle across\r
 * later cells previews the continued series in a dashed range; releasing writes the values\r
 * and extends the selection. The handle is a button too: ←/→ resize the preview, Enter fills\r
 * and Escape cancels.\r
 */\r
export function FillHandle({\r
  caption,\r
  columns,\r
  rowLabel,\r
  initialValues,\r
  selectionEnd,\r
  handleLabel,\r
  idleMessage,\r
  filledMessage,\r
  onChange,\r
}: FillHandleProps) {\r
  const cellRefs = useRef<(HTMLTableCellElement | null)[]>([]);\r
  const [values, setValues] = useState(initialValues);\r
  const [end, setEnd] = useState(selectionEnd);\r
  const [preview, setPreview] = useState<number | null>(null);\r
  const [message, setMessage] = useState(idleMessage);\r
  const dragging = useRef(false);\r
  // The handle moves to the new last cell after filling; keyboard focus follows it there.\r
  const handleRef = useRef<HTMLButtonElement | null>(null);\r
  const refocusHandle = useRef(false);\r
\r
  function commit() {\r
    if (preview === null || preview <= end) {\r
      setPreview(null);\r
      return;\r
    }\r
    const filled: number[] = [];\r
    const next = values.map((value, index) => {\r
      if (index <= end || index > preview) return value;\r
      const fill = seriesValue(values, end, index);\r
      filled.push(fill);\r
      return fill;\r
    });\r
    refocusHandle.current = document.activeElement === handleRef.current;\r
    setValues(next);\r
    setEnd(preview);\r
    setPreview(null);\r
    setMessage(filledMessage(filled));\r
    onChange?.(next);\r
  }\r
\r
  function cellAt(clientX: number) {\r
    const index = cellRefs.current.findIndex((cell) => {\r
      const rect = cell?.getBoundingClientRect();\r
      return rect ? clientX >= rect.left && clientX < rect.right : false;\r
    });\r
    if (index >= 0) return index;\r
    const first = cellRefs.current[0]?.getBoundingClientRect();\r
    return first && clientX < first.left ? 0 : values.length - 1;\r
  }\r
\r
  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
    dragging.current = true;\r
    setPreview(end);\r
  }\r
\r
  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {\r
    if (!dragging.current) return;\r
    setPreview(Math.max(end, cellAt(event.clientX)));\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {\r
    const current = preview ?? end;\r
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {\r
      event.preventDefault();\r
      const delta = event.key === "ArrowRight" ? 1 : -1;\r
      setPreview(Math.min(values.length - 1, Math.max(end, current + delta)));\r
    } else if (event.key === "Enter") {\r
      event.preventDefault();\r
      commit();\r
    } else if (event.key === "Escape") {\r
      setPreview(null);\r
    }\r
  }\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      <table className="w-full table-fixed border-collapse text-center tabular-nums">\r
        <caption className="sr-only">{caption}</caption>\r
        <thead>\r
          <tr className="text-xs text-slate-500">\r
            <td className="w-20" />\r
            {columns.map((column) => (\r
              <th key={column} scope="col" className="pb-1 font-medium">\r
                {column}\r
              </th>\r
            ))}\r
          </tr>\r
        </thead>\r
        <tbody>\r
          <tr>\r
            <th scope="row" className="pr-2 text-left text-xs font-medium text-slate-600">\r
              {rowLabel}\r
            </th>\r
            {values.map((value, index) => {\r
              const inSelection = index <= end;\r
              const inPreview = preview !== null && index > end && index <= preview;\r
              const edge = inSelection\r
                ? \`border-y-2 border-blue-600 bg-blue-50 \${index === 0 ? "border-l-2" : ""} \${index === end ? "border-r-2" : ""}\`\r
                : inPreview\r
                  ? \`border-y border-dashed border-blue-500 \${index === preview ? "border-r" : ""}\`\r
                  : "border border-slate-200";\r
              return (\r
                <td\r
                  key={columns[index]}\r
                  ref={(cell) => {\r
                    cellRefs.current[index] = cell;\r
                  }}\r
                  className={\`relative h-9 \${edge}\`}\r
                >\r
                  {inPreview ? (\r
                    <span className="text-slate-400">{seriesValue(values, end, index)}</span>\r
                  ) : (\r
                    <span className="text-slate-900">{value ?? ""}</span>\r
                  )}\r
                  {index === end && (\r
                    <button\r
                      ref={(handle) => {\r
                        handleRef.current = handle;\r
                        if (handle && refocusHandle.current) {\r
                          refocusHandle.current = false;\r
                          handle.focus();\r
                        }\r
                      }}\r
                      type="button"\r
                      aria-label={handleLabel}\r
                      onPointerDown={handlePointerDown}\r
                      onPointerMove={handlePointerMove}\r
                      onPointerUp={() => {\r
                        dragging.current = false;\r
                        commit();\r
                      }}\r
                      onKeyDown={handleKeyDown}\r
                      onBlur={() => setPreview(null)}\r
                      className="absolute -right-[5px] -bottom-[5px] z-10 size-2.5 cursor-crosshair touch-none border border-white bg-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none"\r
                    />\r
                  )}\r
                </td>\r
              );\r
            })}\r
          </tr>\r
        </tbody>\r
      </table>\r
      <p role="status" className="text-xs text-slate-500">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};