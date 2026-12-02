var e=`import { useState } from "react";\r
\r
import { HoverCard } from "@/shared/ui/patterns/hover-card/HoverCard";\r
\r
function ProfilePreview() {\r
  return (\r
    <>\r
      <span className="flex items-center gap-3">\r
        <span className="grid size-10 place-items-center rounded-full bg-amber-100 font-semibold text-amber-800">\r
          김\r
        </span>\r
        <span>\r
          <span className="block text-sm font-semibold text-slate-900">김하늘</span>\r
          <span className="block text-xs text-slate-500">프로덕트 디자이너</span>\r
        </span>\r
      </span>\r
      <span className="mt-3 block text-xs leading-5 text-slate-600">\r
        디자인 시스템 팀 · 최근 활동 2시간 전\r
      </span>\r
    </>\r
  );\r
}\r
\r
export function HoverCardDemo() {\r
  const [message, setMessage] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-3 pb-28">\r
      <p className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700">\r
        <HoverCard content={<ProfilePreview />}>\r
          <a\r
            href="#profile"\r
            onClick={(event) => {\r
              // A real app would route to the profile page here.\r
              event.preventDefault();\r
              setMessage("김하늘 님 프로필로 이동해요");\r
            }}\r
            className="font-semibold text-blue-700 underline-offset-2 hover:underline"\r
          >\r
            @김하늘\r
          </a>\r
        </HoverCard>{" "}\r
        님이 시안을 수정했어요\r
      </p>\r
      <p role="status" className="min-h-5 text-center text-xs text-slate-500">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};