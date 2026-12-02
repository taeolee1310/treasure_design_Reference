var e=`import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";\r
\r
const REFRESH_DISTANCE = 64;\r
\r
type RefreshState = "idle" | "loading" | "success" | "error";\r
const DEFAULT_LABELS = {\r
  button: "새로고침",\r
  pull: "아래로 당기기",\r
  release: "놓아서 새로고침",\r
  loading: "새 소식을 불러오는 중",\r
  success: "새로고침을 완료했어요",\r
  error: "새로고침에 실패했어요. 다시 시도해 주세요.",\r
};\r
\r
interface PullToRefreshProps {\r
  readonly onRefresh: (signal: AbortSignal) => Promise<void>;\r
  readonly children: ReactNode;\r
  readonly labels?: typeof DEFAULT_LABELS;\r
}\r
\r
export function PullToRefresh({\r
  onRefresh,\r
  children,\r
  labels = DEFAULT_LABELS,\r
}: PullToRefreshProps) {\r
  const area = useRef<HTMLDivElement>(null);\r
  const request = useRef<AbortController | null>(null);\r
  const [state, setState] = useState<RefreshState>("idle");\r
  const [pull, setPull] = useState(0);\r
\r
  useEffect(() => () => request.current?.abort(), []);\r
\r
  async function refresh() {\r
    if (request.current) return;\r
    const controller = new AbortController();\r
    request.current = controller;\r
    setState("loading");\r
    try {\r
      await onRefresh(controller.signal);\r
      if (!controller.signal.aborted) setState("success");\r
    } catch {\r
      if (!controller.signal.aborted) setState("error");\r
    } finally {\r
      request.current = null;\r
    }\r
  }\r
\r
  const refreshFromGesture = useEffectEvent(refresh);\r
\r
  useEffect(() => {\r
    const list = area.current;\r
    if (!list) return;\r
    let start: { x: number; y: number; id: number } | undefined;\r
    let distance = 0;\r
\r
    function cancel() {\r
      start = undefined;\r
      distance = 0;\r
      setPull(0);\r
    }\r
\r
    function begin(event: TouchEvent) {\r
      const touch = event.touches[0];\r
      if (\r
        !touch ||\r
        event.touches.length !== 1 ||\r
        request.current ||\r
        (area.current?.scrollTop ?? 0) > 0\r
      ) {\r
        cancel();\r
        return;\r
      }\r
      start = { x: touch.clientX, y: touch.clientY, id: touch.identifier };\r
    }\r
\r
    function move(event: TouchEvent) {\r
      if (!start) return;\r
      const touch = event.touches[0];\r
      if (!touch || event.touches.length !== 1 || touch.identifier !== start.id) {\r
        cancel();\r
        return;\r
      }\r
      const deltaY = touch.clientY - start.y;\r
      const deltaX = Math.abs(touch.clientX - start.x);\r
      if (deltaY <= 0 || deltaX > deltaY) {\r
        cancel();\r
        return;\r
      }\r
      if (event.cancelable) event.preventDefault();\r
      distance = Math.min(deltaY, REFRESH_DISTANCE * 1.2);\r
      setPull(distance);\r
    }\r
\r
    function finish() {\r
      const crossedThreshold = distance >= REFRESH_DISTANCE;\r
      cancel();\r
      if (crossedThreshold) void refreshFromGesture();\r
    }\r
\r
    list.addEventListener("touchstart", begin, { passive: true });\r
    list.addEventListener("touchmove", move, { passive: false });\r
    list.addEventListener("touchend", finish);\r
    list.addEventListener("touchcancel", cancel);\r
    return () => {\r
      list.removeEventListener("touchstart", begin);\r
      list.removeEventListener("touchmove", move);\r
      list.removeEventListener("touchend", finish);\r
      list.removeEventListener("touchcancel", cancel);\r
    };\r
  }, []);\r
\r
  return (\r
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900">\r
      <div className="flex min-h-11 items-center gap-2 border-b border-slate-200 px-3 py-2">\r
        <button\r
          type="button"\r
          onClick={() => void refresh()}\r
          disabled={state === "loading"}\r
          className="shrink-0 rounded-md border border-slate-300 px-2 py-1 text-sm font-medium disabled:opacity-50"\r
        >\r
          {labels.button}\r
        </button>\r
        <p role="status" className="text-xs text-slate-700">\r
          {state === "idle" ? "" : labels[state]}\r
        </p>\r
      </div>\r
      <div ref={area} className="relative max-h-40 overflow-auto overscroll-y-contain">\r
        {pull > 0 ? (\r
          <p\r
            aria-hidden="true"\r
            className="absolute inset-x-0 top-0 grid h-9 place-items-center bg-blue-50 text-xs font-medium text-blue-700"\r
          >\r
            {pull >= REFRESH_DISTANCE ? labels.release : labels.pull}\r
          </p>\r
        ) : null}\r
        <div style={{ transform: \`translateY(\${pull * 0.5}px)\` }}>{children}</div>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};