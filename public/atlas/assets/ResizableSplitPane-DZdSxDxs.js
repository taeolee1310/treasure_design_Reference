var e=`import { useRef, type ReactNode } from "react";\r
\r
export interface ResizableSplitPaneProps {\r
  /** Left pane percentage width between \`min\` and \`max\`. */\r
  readonly ratio: number;\r
  readonly min?: number;\r
  readonly max?: number;\r
  readonly onChange: (nextRatio: number) => void;\r
  readonly left: ReactNode;\r
  readonly right: ReactNode;\r
}\r
\r
/**\r
 * Two-column split container with an accessible drag and keyboard separator so users can\r
 * adjust the width balance between navigation and workspace panes.\r
 */\r
export function ResizableSplitPane({\r
  ratio,\r
  min = 25,\r
  max = 75,\r
  onChange,\r
  left,\r
  right,\r
}: ResizableSplitPaneProps) {\r
  const containerRef = useRef<HTMLDivElement>(null);\r
\r
  const clamp = (value: number) => Math.min(max, Math.max(min, Math.round(value)));\r
\r
  const handlePointerMove = (clientX: number) => {\r
    const rect = containerRef.current?.getBoundingClientRect();\r
    if (!rect || rect.width <= 0) return;\r
    onChange(clamp(((clientX - rect.left) / rect.width) * 100));\r
  };\r
\r
  return (\r
    <div\r
      ref={containerRef}\r
      className="flex h-44 w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white"\r
    >\r
      <div style={{ width: \`\${ratio}%\` }} className="shrink-0 overflow-hidden bg-slate-50 p-3">\r
        {left}\r
      </div>\r
      <div\r
        role="separator"\r
        tabIndex={0}\r
        aria-label="패널 크기 조절"\r
        aria-orientation="vertical"\r
        aria-valuemin={min}\r
        aria-valuemax={max}\r
        aria-valuenow={ratio}\r
        onKeyDown={(event) => {\r
          if (event.key === "ArrowLeft") {\r
            event.preventDefault();\r
            onChange(clamp(ratio - 5));\r
          } else if (event.key === "ArrowRight") {\r
            event.preventDefault();\r
            onChange(clamp(ratio + 5));\r
          }\r
        }}\r
        onPointerDown={(event) => {\r
          event.currentTarget.setPointerCapture?.(event.pointerId);\r
          handlePointerMove(event.clientX);\r
        }}\r
        onPointerMove={(event) => {\r
          if (event.buttons === 1) handlePointerMove(event.clientX);\r
        }}\r
        className="flex w-2.5 shrink-0 cursor-col-resize items-center justify-center border-x border-slate-200 bg-slate-100 hover:bg-blue-100 focus-visible:bg-blue-200 focus-visible:outline-none"\r
      >\r
        <span aria-hidden="true" className="h-6 w-0.5 rounded-full bg-slate-400" />\r
      </div>\r
      <div className="min-w-0 flex-1 overflow-hidden p-3">{right}</div>\r
    </div>\r
  );\r
}\r
`;export{e as default};