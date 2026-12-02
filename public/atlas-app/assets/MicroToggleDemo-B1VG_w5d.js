var e=`import { useState } from "react";\r
import { MicroToggle } from "@/shared/ui/patterns/micro-interaction/MicroToggle";\r
\r
function BookmarkIcon({ filled }: { readonly filled: boolean }) {\r
  return (\r
    <svg\r
      viewBox="0 0 24 24"\r
      className={\`size-4 \${filled ? "fill-slate-900" : "fill-none stroke-current stroke-2"}\`}\r
    >\r
      <path d="M6 3h12v18l-6-4-6 4V3Z" />\r
    </svg>\r
  );\r
}\r
\r
export function MicroToggleDemo() {\r
  const [saved, setSaved] = useState(false);\r
  return (\r
    <article className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white">\r
      <div className="h-28 bg-gradient-to-br from-amber-200 to-orange-300" />\r
      <div className="flex items-center justify-between gap-2 p-3">\r
        <h3 className="text-sm font-semibold text-slate-900">주말 브런치 맛집 5곳</h3>\r
        <MicroToggle\r
          pressed={saved}\r
          onPressedChange={setSaved}\r
          label="저장"\r
          pressedLabel="저장됨"\r
          icon={(pressed) => <BookmarkIcon filled={pressed} />}\r
        />\r
      </div>\r
    </article>\r
  );\r
}\r
`;export{e as default};