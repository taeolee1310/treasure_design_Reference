var e=`import { useSyncExternalStore } from "react";\r
\r
function subscribe(onChange: () => void) {\r
  window.addEventListener("online", onChange);\r
  window.addEventListener("offline", onChange);\r
  return () => {\r
    window.removeEventListener("online", onChange);\r
    window.removeEventListener("offline", onChange);\r
  };\r
}\r
\r
/** True while the browser reports a network connection. */\r
export function useOnlineStatus() {\r
  return useSyncExternalStore(\r
    subscribe,\r
    () => navigator.onLine,\r
    () => true,\r
  );\r
}\r
\r
export interface OfflineStateProps {\r
  readonly onRetry: () => void;\r
  readonly title?: string;\r
  readonly description?: string;\r
  readonly retryLabel?: string;\r
}\r
\r
/**\r
 * Shown in place of content that needs the network. Says what happened, that it will\r
 * reload on its own once the connection is back, and offers a manual retry.\r
 * It is a status region, so the change is announced without moving focus.\r
 */\r
export function OfflineState({\r
  onRetry,\r
  title = "인터넷 연결이 끊겼어요",\r
  description = "연결되면 자동으로 다시 불러와요.",\r
  retryLabel = "다시 시도",\r
}: OfflineStateProps) {\r
  return (\r
    <div role="status" className="rounded-xl border border-slate-200 bg-white p-5 text-center">\r
      <svg\r
        viewBox="0 0 24 24"\r
        aria-hidden="true"\r
        className="mx-auto size-8 text-slate-400"\r
        fill="none"\r
        stroke="currentColor"\r
        strokeWidth="1.8"\r
        strokeLinecap="round"\r
      >\r
        <path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0M12 19h.01M3 3l18 18" />\r
      </svg>\r
      <p className="mt-2 text-sm font-semibold text-slate-900">{title}</p>\r
      <p className="mt-1 text-xs text-slate-500">{description}</p>\r
      <button\r
        type="button"\r
        onClick={onRetry}\r
        className="mt-4 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"\r
      >\r
        {retryLabel}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};