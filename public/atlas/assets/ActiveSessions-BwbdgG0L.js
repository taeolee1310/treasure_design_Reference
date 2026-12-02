var e=`export interface DeviceSession {\r
  readonly id: string;\r
  readonly device: string;\r
  readonly location: string;\r
  readonly lastActive: string;\r
  readonly current?: boolean;\r
}\r
\r
export interface ActiveSessionListProps {\r
  readonly sessions: readonly DeviceSession[];\r
  readonly onSignOut: (id: string) => void;\r
  readonly onSignOutOthers?: () => void;\r
}\r
\r
/**\r
 * Security management list showing every device signed into an account. Marks the current\r
 * device clearly so users can revoke unfamiliar sessions without locking themselves out.\r
 */\r
export function ActiveSessionList({\r
  sessions,\r
  onSignOut,\r
  onSignOutOthers,\r
}: ActiveSessionListProps) {\r
  const hasOthers = sessions.some((session) => !session.current);\r
\r
  return (\r
    <section\r
      aria-label="로그인된 기기"\r
      className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white"\r
    >\r
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">\r
        <h3 className="text-xs font-semibold text-slate-900">로그인된 기기 ({sessions.length})</h3>\r
        {hasOthers && onSignOutOthers ? (\r
          <button\r
            type="button"\r
            onClick={onSignOutOthers}\r
            className="text-xs font-medium text-rose-700 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            다른 기기 모두 해제\r
          </button>\r
        ) : null}\r
      </header>\r
\r
      <ul className="divide-y divide-slate-100">\r
        {sessions.map((session) => (\r
          <li key={session.id} className="flex items-center justify-between gap-2 px-4 py-2.5">\r
            <div className="min-w-0">\r
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-900">\r
                <span className="truncate">{session.device}</span>\r
                {session.current ? (\r
                  <span className="shrink-0 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">\r
                    현재 기기\r
                  </span>\r
                ) : null}\r
              </p>\r
              <p className="text-[11px] text-slate-500">\r
                {session.location} · {session.lastActive}\r
              </p>\r
            </div>\r
            {session.current ? null : (\r
              <button\r
                type="button"\r
                aria-label={\`\${session.device} 로그아웃\`}\r
                onClick={() => onSignOut(session.id)}\r
                className="shrink-0 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              >\r
                로그아웃\r
              </button>\r
            )}\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};