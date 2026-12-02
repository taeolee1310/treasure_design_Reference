var e=`import { useId, useState, type FormEvent } from "react";\r
\r
export interface ThreadComment {\r
  readonly id: string;\r
  readonly author: string;\r
  readonly time: string;\r
  readonly body: string;\r
  readonly replies?: readonly ThreadComment[];\r
}\r
\r
export interface CommentThreadProps {\r
  readonly comments: readonly ThreadComment[];\r
  readonly onReply: (parentId: string, body: string) => void;\r
  readonly replyLabel?: string;\r
  readonly showRepliesLabel?: (count: number) => string;\r
  readonly hideRepliesLabel?: string;\r
  readonly placeholder?: string;\r
  readonly sendLabel?: string;\r
}\r
\r
function ReplyForm({\r
  onSubmit,\r
  placeholder,\r
  sendLabel,\r
}: {\r
  readonly onSubmit: (body: string) => void;\r
  readonly placeholder: string;\r
  readonly sendLabel: string;\r
}) {\r
  const [body, setBody] = useState("");\r
  function submit(event: FormEvent) {\r
    event.preventDefault();\r
    if (!body.trim()) return;\r
    onSubmit(body.trim());\r
    setBody("");\r
  }\r
  return (\r
    <form onSubmit={submit} className="mt-2 flex gap-2">\r
      <input\r
        autoFocus\r
        aria-label={placeholder}\r
        value={body}\r
        placeholder={placeholder}\r
        onChange={(event) => setBody(event.target.value)}\r
        className="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 py-1 text-sm"\r
      />\r
      <button\r
        type="submit"\r
        className="rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white"\r
      >\r
        {sendLabel}\r
      </button>\r
    </form>\r
  );\r
}\r
\r
interface ItemProps {\r
  readonly comment: ThreadComment;\r
  readonly nested: boolean;\r
  readonly headingId: string;\r
  readonly replyLabel: string;\r
  readonly replying: boolean;\r
  readonly onReplyToggle?: () => void;\r
}\r
\r
function Item({ comment, nested, headingId, replyLabel, replying, onReplyToggle }: ItemProps) {\r
  return (\r
    <article aria-labelledby={headingId} className="flex gap-2">\r
      <span\r
        aria-hidden="true"\r
        className={\`grid shrink-0 place-items-center rounded-full bg-slate-200 font-semibold text-slate-600 \${nested ? "size-6 text-[10px]" : "size-8 text-xs"}\`}\r
      >\r
        {comment.author[0]}\r
      </span>\r
      <div className="min-w-0 flex-1">\r
        <p className="text-xs text-slate-500">\r
          <b id={headingId} className="mr-1 text-slate-900">\r
            {comment.author}\r
          </b>\r
          {comment.time}\r
        </p>\r
        <p className="text-sm text-slate-800">{comment.body}</p>\r
        {onReplyToggle ? (\r
          <button\r
            type="button"\r
            aria-expanded={replying}\r
            onClick={onReplyToggle}\r
            className="mt-0.5 text-xs font-semibold text-slate-500 hover:text-slate-800"\r
          >\r
            {replyLabel}\r
          </button>\r
        ) : null}\r
      </div>\r
    </article>\r
  );\r
}\r
\r
/**\r
 * Comments with one level of replies indented under them. Replies fold behind\r
 * "답글 2개 보기", and 답글 opens a field right under the comment it answers.\r
 */\r
export function CommentThread({\r
  comments,\r
  onReply,\r
  replyLabel = "답글",\r
  showRepliesLabel = (count) => \`답글 \${count}개 보기\`,\r
  hideRepliesLabel = "답글 접기",\r
  placeholder = "답글 쓰기",\r
  sendLabel = "등록",\r
}: CommentThreadProps) {\r
  const id = useId();\r
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());\r
  const [replying, setReplying] = useState<string | null>(null);\r
\r
  function toggle(commentId: string) {\r
    setOpen((current) => {\r
      const next = new Set(current);\r
      if (next.has(commentId)) next.delete(commentId);\r
      else next.add(commentId);\r
      return next;\r
    });\r
  }\r
\r
  return (\r
    <ul className="grid gap-4">\r
      {comments.map((comment) => {\r
        const replies = comment.replies ?? [];\r
        const shown = open.has(comment.id);\r
        return (\r
          <li key={comment.id}>\r
            <Item\r
              comment={comment}\r
              nested={false}\r
              headingId={\`\${id}-\${comment.id}\`}\r
              replyLabel={replyLabel}\r
              replying={replying === comment.id}\r
              onReplyToggle={() => setReplying(replying === comment.id ? null : comment.id)}\r
            />\r
            <div className="ml-10">\r
              {replying === comment.id ? (\r
                <ReplyForm\r
                  placeholder={placeholder}\r
                  sendLabel={sendLabel}\r
                  onSubmit={(body) => {\r
                    onReply(comment.id, body);\r
                    setReplying(null);\r
                    setOpen((current) => new Set([...current, comment.id]));\r
                  }}\r
                />\r
              ) : null}\r
              {replies.length ? (\r
                <button\r
                  type="button"\r
                  aria-expanded={shown}\r
                  onClick={() => toggle(comment.id)}\r
                  className="mt-1 text-xs font-semibold text-blue-700"\r
                >\r
                  {shown ? hideRepliesLabel : showRepliesLabel(replies.length)}\r
                </button>\r
              ) : null}\r
              {shown ? (\r
                <ul className="mt-2 grid gap-2 border-l-2 border-slate-100 pl-3">\r
                  {replies.map((reply) => (\r
                    <li key={reply.id}>\r
                      <Item\r
                        comment={reply}\r
                        nested\r
                        headingId={\`\${id}-\${reply.id}\`}\r
                        replyLabel={replyLabel}\r
                        replying={false}\r
                      />\r
                    </li>\r
                  ))}\r
                </ul>\r
              ) : null}\r
            </div>\r
          </li>\r
        );\r
      })}\r
    </ul>\r
  );\r
}\r
`;export{e as default};