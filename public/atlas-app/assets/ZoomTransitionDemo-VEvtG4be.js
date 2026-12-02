var e=`import { useRef, useState, type MouseEvent } from "react";\r
import { ZoomTransition } from "@/shared/ui/patterns/zoom-transition/ZoomTransition";\r
\r
const APPS = [\r
  { id: "photo", label: "사진", tone: "bg-rose-400", body: "최근 항목 128장" },\r
  { id: "memo", label: "메모", tone: "bg-amber-400", body: "우유, 달걀, 식빵 사기" },\r
  { id: "weather", label: "날씨", tone: "bg-sky-400", body: "맑음 18°" },\r
];\r
\r
export function ZoomTransitionDemo() {\r
  const screenRef = useRef<HTMLDivElement>(null);\r
  const triggerRef = useRef<HTMLButtonElement | null>(null);\r
  const [openId, setOpenId] = useState<string | null>(null);\r
  const [shown, setShown] = useState(APPS[0]!);\r
  const [origin, setOrigin] = useState({ x: 0, y: 0 });\r
\r
  function open(app: (typeof APPS)[number], event: MouseEvent<HTMLButtonElement>) {\r
    const box = screenRef.current?.getBoundingClientRect();\r
    const icon = event.currentTarget.getBoundingClientRect();\r
    if (box)\r
      setOrigin({\r
        x: icon.left + icon.width / 2 - box.left,\r
        y: icon.top + icon.height / 2 - box.top,\r
      });\r
    triggerRef.current = event.currentTarget;\r
    setShown(app);\r
    setOpenId(app.id);\r
  }\r
\r
  function close() {\r
    setOpenId(null);\r
    triggerRef.current?.focus();\r
  }\r
\r
  return (\r
    <div\r
      ref={screenRef}\r
      className="relative h-72 w-48 overflow-hidden rounded-3xl bg-gradient-to-b from-indigo-200 to-slate-200 p-4"\r
    >\r
      <ul className="grid grid-cols-3 gap-3" inert={openId !== null}>\r
        {APPS.map((app) => (\r
          <li key={app.id}>\r
            <button\r
              type="button"\r
              onClick={(event) => open(app, event)}\r
              className="grid w-full justify-items-center gap-1 text-[11px] text-slate-800"\r
            >\r
              <span className={\`size-10 rounded-xl \${app.tone}\`} />\r
              {app.label}\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
      <ZoomTransition open={openId !== null} origin={origin} label={shown.label}>\r
        <div className="h-full bg-white p-4">\r
          <div className="flex items-center justify-between">\r
            <h3 className="text-base font-semibold text-slate-900">{shown.label}</h3>\r
            <button\r
              type="button"\r
              autoFocus\r
              onClick={close}\r
              className="rounded-md px-2 py-1 text-xs text-blue-700"\r
            >\r
              홈으로\r
            </button>\r
          </div>\r
          <p className="mt-3 text-sm text-slate-700">{shown.body}</p>\r
        </div>\r
      </ZoomTransition>\r
    </div>\r
  );\r
}\r
`;export{e as default};