var e=`import { useState } from "react";\r
import {\r
  CommentThread,\r
  type ThreadComment,\r
} from "@/shared/ui/patterns/comment-thread/CommentThread";\r
\r
const INITIAL: readonly ThreadComment[] = [\r
  {\r
    id: "1",\r
    author: "하늘",\r
    time: "2시간 전",\r
    body: "사진 정말 좋네요",\r
    replies: [{ id: "1-1", author: "도윤", time: "1시간 전", body: "고마워요" }],\r
  },\r
  { id: "2", author: "서연", time: "1시간 전", body: "어디서 찍었어요?", replies: [] },\r
];\r
\r
export function CommentThreadDemo() {\r
  const [comments, setComments] = useState(INITIAL);\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="mb-3 text-sm font-bold text-slate-900">댓글 2</h3>\r
      <CommentThread\r
        comments={comments}\r
        replyLabel="답글"\r
        showRepliesLabel={(count) => \`답글 \${count}개 보기\`}\r
        hideRepliesLabel="답글 접기"\r
        placeholder="답글 쓰기"\r
        sendLabel="등록"\r
        onReply={(parentId, body) =>\r
          setComments((current) =>\r
            current.map((comment) =>\r
              comment.id === parentId\r
                ? {\r
                    ...comment,\r
                    replies: [\r
                      ...(comment.replies ?? []),\r
                      { id: \`\${parentId}-\${Date.now()}\`, author: "나", time: "방금", body },\r
                    ],\r
                  }\r
                : comment,\r
            ),\r
          )\r
        }\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};