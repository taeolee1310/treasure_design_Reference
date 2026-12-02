var e=`import { ScrollBounce } from "@/shared/ui/patterns/scroll-bounce/ScrollBounce";\r
\r
const ALERTS = [\r
  "택배가 도착했어요",\r
  "새 댓글이 달렸어요",\r
  "결제가 완료됐어요",\r
  "친구가 초대했어요",\r
  "이번 주 리포트",\r
  "보안 알림",\r
  "이벤트 당첨 안내",\r
  "업데이트 안내",\r
];\r
\r
export function ScrollBounceDemo() {\r
  return (\r
    <section className="w-full max-w-xs">\r
      <h2 className="mb-2 text-sm font-semibold text-slate-900">알림</h2>\r
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">\r
        <ScrollBounce label="알림" height={200}>\r
          <ul className="divide-y divide-slate-100 bg-white text-sm">\r
            {ALERTS.map((alert) => (\r
              <li key={alert} className="px-3 py-3 text-slate-800">\r
                {alert}\r
              </li>\r
            ))}\r
          </ul>\r
        </ScrollBounce>\r
      </div>\r
      <p className="mt-2 text-xs text-slate-600">끝에서 더 당기면 늘어났다 돌아와요</p>\r
    </section>\r
  );\r
}\r
`;export{e as default};