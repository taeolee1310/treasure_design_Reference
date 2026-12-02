var e=`import { useState } from "react";\r
\r
import {\r
  ActiveSessionList,\r
  type DeviceSession,\r
} from "@/shared/ui/patterns/active-sessions/ActiveSessions";\r
\r
const INITIAL_SESSIONS: readonly DeviceSession[] = [\r
  { id: "mac", device: "MacBook Pro", location: "서울", lastActive: "지금 사용 중", current: true },\r
  { id: "iphone", device: "iPhone 16", location: "서울", lastActive: "12분 전" },\r
  { id: "win", device: "Windows PC", location: "부산", lastActive: "어제" },\r
];\r
\r
export function ActiveSessionsDemo() {\r
  const [sessions, setSessions] = useState<readonly DeviceSession[]>(INITIAL_SESSIONS);\r
  const [status, setStatus] = useState("");\r
\r
  const handleSignOut = (id: string) => {\r
    const target = sessions.find((item) => item.id === id);\r
    setSessions((current) => current.filter((item) => item.id !== id));\r
    if (target) setStatus(\`\${target.device} 기기를 로그아웃했어요.\`);\r
  };\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-2">\r
      <ActiveSessionList\r
        sessions={sessions}\r
        onSignOut={handleSignOut}\r
        onSignOutOthers={() => {\r
          setSessions((current) => current.filter((item) => item.current));\r
          setStatus("다른 기기를 모두 로그아웃했어요.");\r
        }}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {status || "현재 기기를 제외하고 원격 로그아웃할 수 있어요."}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};