var e=`import { useState } from "react";\r
\r
import { MaintenancePage } from "@/shared/ui/patterns/maintenance-page/MaintenancePage";\r
\r
// Fixed schedule so the demo always reads the same; in a real page \`now\` is left out.\r
const START = new Date(2026, 10, 23, 2, 0);\r
const END = new Date(2026, 10, 23, 6, 0);\r
const NOW = new Date(2026, 10, 23, 4, 30);\r
\r
export function MaintenancePageDemo() {\r
  const [notified, setNotified] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-xs">\r
      <MaintenancePage\r
        title="서비스 점검 중이에요"\r
        start={START}\r
        end={END}\r
        now={NOW}\r
        formatDay={(date) => \`\${date.getMonth() + 1}월 \${date.getDate()}일\`}\r
        formatRemaining={(minutes) =>\r
          \`약 \${Math.floor(minutes / 60)}시간 \${minutes % 60}분 남았어요\`\r
        }\r
        notified={notified}\r
        onNotify={() => setNotified(true)}\r
        notifyLabel="끝나면 알림 받기"\r
        notifiedLabel="끝나면 메일로 알려 드릴게요"\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};