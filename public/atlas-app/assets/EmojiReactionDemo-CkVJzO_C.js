var e=`import { useState } from "react";\r
import { EmojiReaction, type Reaction } from "@/shared/ui/patterns/emoji-reaction/EmojiReaction";\r
\r
const CHOICES = [\r
  { emoji: "👍", name: "좋아요" },\r
  { emoji: "🎉", name: "축하" },\r
  { emoji: "😂", name: "웃겨요" },\r
  { emoji: "😮", name: "놀라워요" },\r
  { emoji: "🙏", name: "고마워요" },\r
];\r
\r
export function EmojiReactionDemo() {\r
  const [reactions, setReactions] = useState<readonly Reaction[]>([\r
    { emoji: "👍", name: "좋아요", count: 3, mine: false },\r
    { emoji: "🎉", name: "축하", count: 1, mine: false },\r
  ]);\r
\r
  function toggle(emoji: string) {\r
    setReactions((current) => {\r
      const found = current.find((reaction) => reaction.emoji === emoji);\r
      if (!found) {\r
        const choice = CHOICES.find((item) => item.emoji === emoji);\r
        return choice ? [...current, { ...choice, count: 1, mine: true }] : current;\r
      }\r
      return current.map((reaction) =>\r
        reaction.emoji === emoji\r
          ? { ...reaction, mine: !reaction.mine, count: reaction.count + (reaction.mine ? -1 : 1) }\r
          : reaction,\r
      );\r
    });\r
  }\r
\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-slate-50 p-4">\r
      <p className="text-xs text-slate-500">도윤</p>\r
      <p className="mt-1 w-fit rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-sm text-slate-900 shadow-sm">\r
        회의 자료 올렸어요\r
      </p>\r
      <div className="mt-2">\r
        <EmojiReaction\r
          reactions={reactions}\r
          choices={CHOICES}\r
          onToggle={toggle}\r
          addLabel="반응 추가"\r
        />\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};