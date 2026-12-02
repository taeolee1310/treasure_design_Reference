var e=`import { useState } from "react";\r
import { WrittenReview } from "@/shared/ui/patterns/written-review/WrittenReview";\r
\r
const LABELS = {\r
  stars: "별점",\r
  body: "후기",\r
  submit: "후기 올리기",\r
  needStars: "별점을 골라 주세요",\r
  hint: (min: number) => \`\${min}자 이상 써 주세요\`,\r
};\r
\r
export function WrittenReviewDemo() {\r
  const [posted, setPosted] = useState<{ stars: number; body: string } | null>(null);\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="mb-3 text-base font-bold text-slate-900">린넨 셔츠 후기</h3>\r
      {posted ? (\r
        <div role="status" className="grid gap-2">\r
          <p className="text-sm font-semibold text-slate-900">후기를 올렸어요</p>\r
          <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm">\r
            <span className="text-amber-500">{"★".repeat(posted.stars)}</span> {posted.body}\r
          </p>\r
          <button\r
            type="button"\r
            onClick={() => setPosted(null)}\r
            className="justify-self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
          >\r
            처음부터\r
          </button>\r
        </div>\r
      ) : (\r
        <WrittenReview\r
          onSubmit={setPosted}\r
          minLength={10}\r
          placeholder="핏이 딱 좋고 색도 예뻐요"\r
          labels={LABELS}\r
        />\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};