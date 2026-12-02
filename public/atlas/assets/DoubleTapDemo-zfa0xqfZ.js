var e=`import { useState } from "react";\r
import { DoubleTap } from "@/shared/ui/patterns/double-tap/DoubleTap";\r
\r
export function DoubleTapDemo() {\r
  const [liked, setLiked] = useState(false);\r
  const count = 12 + (liked ? 1 : 0);\r
\r
  return (\r
    <article className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white">\r
      <DoubleTap label="바다 사진" liked={liked} onLike={() => setLiked(true)}>\r
        <div className="h-52 bg-gradient-to-b from-sky-300 via-sky-400 to-blue-700" />\r
      </DoubleTap>\r
      <div className="flex items-center justify-between px-3 py-2">\r
        <p className="text-sm text-slate-800">여름 바다</p>\r
        <button\r
          type="button"\r
          aria-pressed={liked}\r
          onClick={() => setLiked((value) => !value)}\r
          className="flex items-center gap-1 rounded-full px-2 py-1 text-sm text-slate-700 hover:bg-slate-100 aria-pressed:text-rose-600"\r
        >\r
          <svg\r
            viewBox="0 0 24 24"\r
            aria-hidden="true"\r
            className={\`size-4 \${liked ? "fill-rose-600" : "fill-none stroke-current stroke-2"}\`}\r
          >\r
            <path d="M12 21s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.1-8 11-8 11Z" />\r
          </svg>\r
          좋아요 {count}\r
        </button>\r
      </div>\r
    </article>\r
  );\r
}\r
`;export{e as default};