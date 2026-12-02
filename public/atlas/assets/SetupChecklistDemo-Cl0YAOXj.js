var e=`import { useState } from "react";\r
import { SetupChecklist } from "@/shared/ui/patterns/setup-checklist/SetupChecklist";\r
\r
const TASKS = [\r
  { id: "photo", label: "프로필 사진 올리기", action: "올리기" },\r
  { id: "invite", label: "팀원 초대하기", action: "초대" },\r
  { id: "project", label: "첫 프로젝트 만들기", action: "만들기" },\r
  { id: "alert", label: "알림 설정하기", action: "설정" },\r
];\r
\r
export function SetupChecklistDemo() {\r
  const [done, setDone] = useState<ReadonlySet<string>>(new Set(["photo"]));\r
  return (\r
    <div className="w-full max-w-xs">\r
      <SetupChecklist\r
        title="시작하기"\r
        doneLabel="완료"\r
        tasks={TASKS.map((task) => ({ ...task, done: done.has(task.id) }))}\r
        onAction={(id) => setDone((current) => new Set([...current, id]))}\r
      />\r
      <p role="status" className="mt-2 h-4 text-xs text-emerald-700">\r
        {done.size === TASKS.length ? "준비를 마쳤어요" : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};