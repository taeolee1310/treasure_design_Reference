var e=`import { useEffect, useState } from "react";\r
\r
import {\r
  PushNotificationBanner,\r
  usePushNotification,\r
} from "@/shared/ui/patterns/push-notification/PushNotification";\r
\r
const NOTICE = { title: "배송이 시작됐어요", body: "주문하신 상품이 출발했어요" } as const;\r
const PREVIEW_MS = 3000;\r
\r
export function PushNotificationDemo() {\r
  const { permission, request, show } = usePushNotification();\r
  const [previewing, setPreviewing] = useState(false);\r
\r
  useEffect(() => {\r
    if (!previewing) return;\r
    const timer = window.setTimeout(() => setPreviewing(false), PREVIEW_MS);\r
    return () => window.clearTimeout(timer);\r
  }, [previewing]);\r
\r
  return (\r
    <div className="flex w-full max-w-xs flex-col items-center gap-3">\r
      <div className="h-24">\r
        {previewing ? (\r
          <PushNotificationBanner\r
            appName="쇼핑앱"\r
            time="지금"\r
            title={NOTICE.title}\r
            body={NOTICE.body}\r
          />\r
        ) : null}\r
      </div>\r
      <div className="w-full rounded-xl border border-slate-200 bg-white p-4">\r
        <p className="text-sm font-semibold text-slate-900">주문 상태 알림</p>\r
        <p className="mt-1 text-xs text-slate-500">배송이 시작되면 알려 드릴게요.</p>\r
        <div className="mt-3 flex gap-2">\r
          <button\r
            type="button"\r
            onClick={() => setPreviewing(true)}\r
            className="flex-1 rounded-lg border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
          >\r
            미리 보기\r
          </button>\r
          {permission === "default" ? (\r
            <button\r
              type="button"\r
              onClick={() => void request()}\r
              className="flex-1 rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
            >\r
              알림 받기\r
            </button>\r
          ) : null}\r
          {permission === "granted" ? (\r
            <button\r
              type="button"\r
              onClick={() => show(NOTICE.title, { body: NOTICE.body })}\r
              className="flex-1 rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
            >\r
              테스트 알림\r
            </button>\r
          ) : null}\r
        </div>\r
        <p role="status" className="mt-2 min-h-4 text-xs text-slate-500">\r
          {permission === "denied" ? "브라우저 설정에서 알림을 허용해 주세요." : null}\r
          {permission === "unsupported" ? "이 브라우저는 알림을 지원하지 않아요." : null}\r
        </p>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};