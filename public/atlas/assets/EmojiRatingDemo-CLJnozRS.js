var e=`import { useState } from "react";\r
import { EmojiRating } from "@/shared/ui/patterns/emoji-rating/EmojiRating";\r
\r
export function EmojiRatingDemo() {\r
  const [value, setValue] = useState<number | null>(null);\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-5">\r
      <EmojiRating\r
        question="배송은 어떠셨나요?"\r
        value={value}\r
        onChange={setValue}\r
        labels={["매우 불만족", "불만족", "보통", "만족", "매우 만족"]}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};