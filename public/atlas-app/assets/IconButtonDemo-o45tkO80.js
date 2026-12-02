var e=`import { useState } from "react";\r
\r
import { IconButton } from "@/shared/ui/patterns/icon-button/IconButton";\r
\r
const icons = {\r
  share: (\r
    <svg\r
      viewBox="0 0 20 20"\r
      fill="none"\r
      stroke="currentColor"\r
      strokeWidth="1.7"\r
      strokeLinecap="round"\r
      strokeLinejoin="round"\r
    >\r
      <path d="M10 3v10M6 7l4-4 4 4M4 12v4h12v-4" />\r
    </svg>\r
  ),\r
  bookmark: (\r
    <svg\r
      viewBox="0 0 20 20"\r
      fill="none"\r
      stroke="currentColor"\r
      strokeWidth="1.7"\r
      strokeLinejoin="round"\r
    >\r
      <path d="M5 3h10v14l-5-3.5L5 17Z" />\r
    </svg>\r
  ),\r
  trash: (\r
    <svg\r
      viewBox="0 0 20 20"\r
      fill="none"\r
      stroke="currentColor"\r
      strokeWidth="1.7"\r
      strokeLinecap="round"\r
    >\r
      <path d="M4 6h12M8 6V4h4v2M6 6l1 11h6l1-11" />\r
    </svg>\r
  ),\r
};\r
\r
const ACTIONS = [\r
  { label: "공유", icon: icons.share, done: "링크를 복사했어요" },\r
  { label: "저장", icon: icons.bookmark, done: "저장한 글에 넣었어요" },\r
  { label: "삭제", icon: icons.trash, done: "글을 삭제했어요" },\r
] as const;\r
\r
export function IconButtonDemo() {\r
  const [message, setMessage] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-xs pb-8">\r
      <article className="rounded-xl border border-slate-200 bg-white p-4">\r
        <p className="text-sm font-semibold text-slate-900">디자인 시스템을 처음 만들 때</p>\r
        <div className="mt-2 flex justify-end gap-1">\r
          {ACTIONS.map((action) => (\r
            <IconButton\r
              key={action.label}\r
              label={action.label}\r
              icon={action.icon}\r
              onClick={() => setMessage(action.done)}\r
            />\r
          ))}\r
        </div>\r
      </article>\r
      <p role="status" className="mt-8 min-h-4 text-center text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};