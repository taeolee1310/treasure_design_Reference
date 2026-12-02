var e=`import { useEffect, useState } from "react";\r
\r
import { AlertDialog } from "@/shared/ui/patterns/alert-dialog/AlertDialog";\r
\r
const WARNING_SECONDS = 15;\r
\r
type Session = "active" | "warning" | "loggedOut";\r
\r
export function AlertDialogDemo() {\r
  const [session, setSession] = useState<Session>("active");\r
  const [secondsLeft, setSecondsLeft] = useState(WARNING_SECONDS);\r
  const [message, setMessage] = useState("");\r
\r
  useEffect(() => {\r
    if (session !== "warning") return;\r
    const timer = window.setInterval(() => setSecondsLeft((seconds) => seconds - 1), 1000);\r
    return () => window.clearInterval(timer);\r
  }, [session]);\r
\r
  // Time ran out while the warning was open: log out without waiting for a click.\r
  if (session === "warning" && secondsLeft <= 0) {\r
    setSession("loggedOut");\r
    setMessage("자동으로 로그아웃됐어요");\r
  }\r
\r
  function showWarning() {\r
    setSecondsLeft(WARNING_SECONDS);\r
    setMessage("");\r
    setSession("warning");\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <div className="rounded-xl border border-slate-200 bg-white p-4">\r
        <p className="text-sm font-semibold text-slate-900">내 계정</p>\r
        <p className="mt-1 text-xs text-slate-500">\r
          {session === "loggedOut" ? "로그아웃 상태예요" : "김하늘 님으로 로그인 중"}\r
        </p>\r
        <button\r
          type="button"\r
          onClick={session === "loggedOut" ? () => setSession("active") : showWarning}\r
          className="mt-3 w-full rounded-lg border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
        >\r
          {session === "loggedOut" ? "다시 로그인" : "자리 비움 보기"}\r
        </button>\r
      </div>\r
      <p role="status" className="min-h-5 text-center text-xs text-slate-500">\r
        {message}\r
      </p>\r
\r
      <AlertDialog\r
        open={session === "warning"}\r
        title="곧 로그아웃돼요"\r
        description="한동안 아무 동작이 없어서 개인정보 보호를 위해 로그아웃할 예정이에요."\r
        actionLabel="로그인 유지"\r
        onAction={() => {\r
          setSession("active");\r
          setMessage("로그인을 유지했어요");\r
        }}\r
        cancelLabel="로그아웃"\r
        onCancel={() => {\r
          setSession("loggedOut");\r
          setMessage("로그아웃했어요");\r
        }}\r
      >\r
        {/* role="timer" is not announced every second; the description says what happens. */}\r
        <p role="timer" className="text-sm font-semibold text-amber-700 tabular-nums">\r
          남은 시간 {secondsLeft}초\r
        </p>\r
      </AlertDialog>\r
    </div>\r
  );\r
}\r
`;export{e as default};