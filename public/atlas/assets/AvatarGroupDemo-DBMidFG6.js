var e=`import { useState } from "react";\r
\r
import { AvatarGroup } from "@/shared/ui/patterns/avatar-group/AvatarGroup";\r
\r
const TEAM = ["김하늘", "이도윤", "박서준", "최유나", "정민호", "한지우"] as const;\r
\r
export function AvatarGroupDemo() {\r
  const [count, setCount] = useState(5);\r
\r
  return (\r
    <div className="flex w-full max-w-xs items-center justify-between rounded-xl border border-slate-200 bg-white p-4">\r
      <div>\r
        <p className="text-sm font-semibold text-slate-900">디자인 시스템</p>\r
        <p className="text-xs text-slate-500">참여 {count}명</p>\r
      </div>\r
      <div className="flex items-center gap-2">\r
        <AvatarGroup\r
          people={TEAM.slice(0, count)}\r
          max={3}\r
          summary={(shown, rest) =>\r
            rest > 0 ? \`\${shown.join(", ")} 외 \${rest}명\` : shown.join(", ")\r
          }\r
        />\r
        <button\r
          type="button"\r
          aria-label="참여자 추가"\r
          disabled={count === TEAM.length}\r
          onClick={() => setCount((value) => value + 1)}\r
          className="grid size-9 place-items-center rounded-full border border-dashed border-slate-300 text-slate-500 disabled:opacity-40"\r
        >\r
          <span aria-hidden="true">+</span>\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};