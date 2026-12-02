var e=`import { useState } from "react";\r
\r
/** \`unsupported\` when the browser has no Notification API (e.g. some in-app browsers). */\r
export type PushPermission = NotificationPermission | "unsupported";\r
\r
function readPermission(): PushPermission {\r
  return typeof window !== "undefined" && "Notification" in window\r
    ? Notification.permission\r
    : "unsupported";\r
}\r
\r
/**\r
 * Asks for system notification permission and shows notifications.\r
 *\r
 * Only call \`request\` from a click on a button that explains the value first\r
 * ("배송 소식 알림 받기"); browsers block prompts that appear on page load, and a\r
 * denied permission cannot be asked again from the page.\r
 */\r
export function usePushNotification() {\r
  const [permission, setPermission] = useState<PushPermission>(readPermission);\r
\r
  async function request(): Promise<PushPermission> {\r
    if (permission === "unsupported") return permission;\r
    const result = await Notification.requestPermission();\r
    setPermission(result);\r
    return result;\r
  }\r
\r
  /** Shows a system notification. Returns false when permission is missing. */\r
  function show(title: string, options?: NotificationOptions): boolean {\r
    if (readPermission() !== "granted") return false;\r
    new Notification(title, options);\r
    return true;\r
  }\r
\r
  return { permission, request, show } as const;\r
}\r
\r
export interface PushNotificationBannerProps {\r
  readonly appName: string;\r
  readonly title: string;\r
  readonly body: string;\r
  readonly time?: string;\r
}\r
\r
/**\r
 * In-page picture of how the system notification will look (lock screen / banner).\r
 * Useful next to the opt-in button and in places where the real one is blocked.\r
 * Decorative: the real notification is what users act on.\r
 */\r
export function PushNotificationBanner({\r
  appName,\r
  title,\r
  body,\r
  time = "지금",\r
}: PushNotificationBannerProps) {\r
  return (\r
    <div\r
      aria-hidden="true"\r
      className="w-72 rounded-2xl bg-white/90 p-3 text-left shadow-lg ring-1 ring-slate-900/5 backdrop-blur"\r
    >\r
      <div className="flex items-center justify-between text-xs text-slate-500">\r
        <span className="flex items-center gap-1.5 font-medium">\r
          <span className="size-4 rounded bg-slate-900" />\r
          {appName}\r
        </span>\r
        <span>{time}</span>\r
      </div>\r
      <p className="mt-1.5 text-sm font-semibold text-slate-900">{title}</p>\r
      <p className="text-sm text-slate-600">{body}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};