var e=`import { useState } from "react";\r
import { PermissionRecovery } from "@/shared/ui/patterns/permission-recovery/PermissionRecovery";\r
\r
export function PermissionRecoveryDemo() {\r
  const [denied, setDenied] = useState(0);\r
  const [manual, setManual] = useState(false);\r
  const [message, setMessage] = useState("");\r
\r
  return (\r
    <section className="grid w-72 content-start gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">내 주변 가게</h3>\r
      {denied === 0 ? (\r
        <button\r
          type="button"\r
          onClick={() => setDenied(1)}\r
          className="justify-self-start rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white"\r
        >\r
          내 위치로 찾기\r
        </button>\r
      ) : (\r
        <PermissionRecovery\r
          title="위치 권한이 꺼져 있어요"\r
          body="내 주변 가게를 찾으려면 위치가 필요해요"\r
          mode={denied === 1 ? "retry" : "settings"}\r
          retryLabel="다시 허용하기"\r
          settingsLabel="설정 열기"\r
          onRetry={() => setDenied(2)}\r
          onOpenSettings={() => setMessage("기기 설정으로 이동해요")}\r
          fallback={\r
            <button\r
              type="button"\r
              aria-expanded={manual}\r
              onClick={() => setManual(true)}\r
              className="text-xs text-slate-700 underline underline-offset-2"\r
            >\r
              주소 직접 입력\r
            </button>\r
          }\r
        />\r
      )}\r
      {manual ? (\r
        <input\r
          aria-label="주소"\r
          placeholder="성수동"\r
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"\r
        />\r
      ) : null}\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};