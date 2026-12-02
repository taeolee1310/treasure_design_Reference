var e=`import { useState } from "react";\r
import { LikeButton } from "@/shared/ui/patterns/like-button/LikeButton";\r
\r
export function LikeButtonDemo() {\r
  const [liked, setLiked] = useState(false);\r
  return (\r
    <article className="w-72 overflow-hidden rounded-3xl border border-slate-200 bg-white">\r
      <div className="h-36 bg-gradient-to-br from-amber-100 to-orange-200" />\r
      <div className="p-4">\r
        <p className="text-sm text-slate-800">새로 연 빵집 다녀왔어요</p>\r
        <div className="mt-2 -ml-3">\r
          <LikeButton\r
            liked={liked}\r
            count={128 + (liked ? 1 : 0)}\r
            onToggle={setLiked}\r
            label="좋아요"\r
          />\r
        </div>\r
      </div>\r
    </article>\r
  );\r
}\r
`;export{e as default};