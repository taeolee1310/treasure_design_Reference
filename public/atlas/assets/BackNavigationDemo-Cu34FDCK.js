var e=`import { useLayoutEffect, useRef, useState } from "react";\r
\r
import { BackButton, useListPosition } from "@/shared/ui/patterns/back-navigation/BackNavigation";\r
\r
const NOTICES = Array.from({ length: 20 }, (_, index) => ({\r
  id: \`n\${index + 1}\`,\r
  title: \`공지 \${index + 1}\`,\r
}));\r
\r
function NoticeList({\r
  onOpen,\r
  restore,\r
}: {\r
  readonly onOpen: (list: HTMLElement | null, id: string) => void;\r
  readonly restore: (list: HTMLElement | null) => string | null;\r
}) {\r
  const listRef = useRef<HTMLUListElement>(null);\r
\r
  useLayoutEffect(() => {\r
    const id = restore(listRef.current);\r
    if (id)\r
      listRef.current\r
        ?.querySelector<HTMLButtonElement>(\`[data-id="\${id}"]\`)\r
        ?.focus({ preventScroll: true });\r
  }, [restore]);\r
\r
  return (\r
    <ul\r
      ref={listRef}\r
      aria-label="공지 목록"\r
      className="h-full divide-y divide-slate-100 overflow-y-auto text-sm"\r
    >\r
      {NOTICES.map((notice) => (\r
        <li key={notice.id}>\r
          <button\r
            type="button"\r
            data-id={notice.id}\r
            onClick={() => onOpen(listRef.current, notice.id)}\r
            className="block w-full px-4 py-3 text-left text-slate-700 hover:bg-slate-50 focus-visible:bg-blue-50 focus-visible:outline-none"\r
          >\r
            {notice.title}\r
          </button>\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
\r
export function BackNavigationDemo() {\r
  const { save, restore } = useListPosition();\r
  const [openId, setOpenId] = useState<string | null>(null);\r
  const notice = NOTICES.find((item) => item.id === openId);\r
\r
  return (\r
    <div className="h-72 w-full max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      {notice ? (\r
        <article className="space-y-3 p-4">\r
          <BackButton label="목록" suffix="으로 돌아가기" onBack={() => setOpenId(null)} />\r
          <h3 className="text-base font-semibold text-slate-900">{notice.title}</h3>\r
          <p className="text-sm text-slate-600">\r
            목록으로 돌아가면 보던 위치에서 이어 볼 수 있어요.\r
          </p>\r
        </article>\r
      ) : (\r
        <NoticeList\r
          restore={restore}\r
          onOpen={(list, id) => {\r
            save(list, id);\r
            setOpenId(id);\r
          }}\r
        />\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};