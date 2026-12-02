var e=`import { useState } from "react";\r
\r
import { OfflineState, useOnlineStatus } from "@/shared/ui/patterns/offline-state/OfflineState";\r
\r
const NEWS = [\r
  "점심 메뉴 투표가 열렸어요",\r
  "새 디자인 가이드가 올라왔어요",\r
  "회의실 예약이 바뀌었어요",\r
] as const;\r
\r
export function OfflineStateDemo() {\r
  const browserOnline = useOnlineStatus();\r
  // The demo cannot cut your network, so it can pretend to be offline.\r
  const [simulatedOffline, setSimulatedOffline] = useState(true);\r
  const [message, setMessage] = useState("");\r
  const online = browserOnline && !simulatedOffline;\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <label className="flex items-center justify-end gap-2 text-xs text-slate-600">\r
        <input\r
          type="checkbox"\r
          checked={simulatedOffline}\r
          onChange={(event) => {\r
            setSimulatedOffline(event.target.checked);\r
            setMessage("");\r
          }}\r
        />\r
        연결 끊김 흉내\r
      </label>\r
      {online ? (\r
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-sm">\r
          {NEWS.map((item) => (\r
            <li key={item} className="px-4 py-2.5">\r
              {item}\r
            </li>\r
          ))}\r
        </ul>\r
      ) : (\r
        <>\r
          <OfflineState\r
            title="인터넷 연결이 끊겼어요"\r
            description="연결되면 자동으로 다시 불러와요."\r
            retryLabel="다시 시도"\r
            onRetry={() => setMessage("아직 연결되지 않았어요")}\r
          />\r
          <p className="text-center text-xs text-slate-500">{message}</p>\r
        </>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};