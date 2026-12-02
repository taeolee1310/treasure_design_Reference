var e=`export interface MaintenancePageProps {\r
  readonly start: Date;\r
  readonly end: Date;\r
  /** Defaults to the current time. */\r
  readonly now?: Date;\r
  readonly notified: boolean;\r
  readonly onNotify: () => void;\r
  readonly title?: string;\r
  /** Builds the "time left" line from whole minutes. */\r
  readonly formatRemaining?: (minutes: number) => string;\r
  /** Date line above the time window, e.g. "11월 23일". */\r
  readonly formatDay?: (date: Date) => string;\r
  readonly notifyLabel?: string;\r
  readonly notifiedLabel?: string;\r
}\r
\r
const time = new Intl.DateTimeFormat("ko-KR", {\r
  hour: "2-digit",\r
  minute: "2-digit",\r
  hourCycle: "h23",\r
});\r
const day = new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric" });\r
\r
function defaultRemaining(minutes: number) {\r
  const hours = Math.floor(minutes / 60);\r
  const rest = minutes % 60;\r
  if (hours === 0) return \`약 \${rest}분 남았어요\`;\r
  return rest === 0 ? \`약 \${hours}시간 남았어요\` : \`약 \${hours}시간 \${rest}분 남았어요\`;\r
}\r
\r
/**\r
 * Planned-downtime page: when it started, when it ends (in the reader's time zone),\r
 * how long is left, and a way to hear when it is over.\r
 */\r
export function MaintenancePage({\r
  start,\r
  end,\r
  now = new Date(),\r
  notified,\r
  onNotify,\r
  title = "서비스 점검 중이에요",\r
  formatRemaining = defaultRemaining,\r
  formatDay = (date) => day.format(date),\r
  notifyLabel = "끝나면 알림 받기",\r
  notifiedLabel = "끝나면 메일로 알려 드릴게요",\r
}: MaintenancePageProps) {\r
  const total = end.getTime() - start.getTime();\r
  const elapsed = Math.min(Math.max(now.getTime() - start.getTime(), 0), total);\r
\r
  return (\r
    <section className="rounded-xl border border-slate-200 bg-white p-5 text-center">\r
      <h1 className="text-base font-semibold text-slate-900">{title}</h1>\r
      <p className="mt-1 text-sm text-slate-600">\r
        {formatDay(start)} <time dateTime={start.toISOString()}>{time.format(start)}</time>–\r
        <time dateTime={end.toISOString()}>{time.format(end)}</time>\r
      </p>\r
      <div\r
        role="progressbar"\r
        aria-label="점검 진행"\r
        aria-valuemin={0}\r
        aria-valuemax={100}\r
        aria-valuenow={Math.round((elapsed / total) * 100)}\r
        className="mx-auto mt-4 h-1.5 max-w-56 overflow-hidden rounded-full bg-slate-100"\r
      >\r
        <div\r
          className="h-full origin-left bg-amber-500"\r
          style={{ transform: \`scaleX(\${elapsed / total})\` }}\r
        />\r
      </div>\r
      <p className="mt-2 text-xs text-slate-500">\r
        {formatRemaining(Math.max(0, Math.ceil((total - elapsed) / 60_000)))}\r
      </p>\r
      <button\r
        type="button"\r
        onClick={onNotify}\r
        disabled={notified}\r
        className="mt-4 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:border-transparent disabled:text-emerald-700"\r
      >\r
        {notified ? notifiedLabel : notifyLabel}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};