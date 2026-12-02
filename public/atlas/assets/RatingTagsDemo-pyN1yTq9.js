var e=`import { useState } from "react";\r
import { RatingTags } from "@/shared/ui/patterns/rating-tags/RatingTags";\r
\r
const GOOD = ["친절해요", "빨라요", "안전 운전", "차가 깨끗해요"];\r
const BAD = ["늦게 왔어요", "불친절해요", "운전이 거칠어요"];\r
\r
export function RatingTagsDemo() {\r
  const [stars, setStars] = useState(0);\r
  const [tags, setTags] = useState<readonly string[]>([]);\r
  const good = stars >= 4;\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">기사님은 어떠셨나요?</h3>\r
      <fieldset className="flex">\r
        <legend className="sr-only">별점</legend>\r
        {[1, 2, 3, 4, 5].map((score) => (\r
          <label key={score} className="cursor-pointer">\r
            <input\r
              type="radio"\r
              name="driver-stars"\r
              aria-label={\`\${score}점\`}\r
              checked={stars === score}\r
              onChange={() => {\r
                if (score >= 4 !== good) setTags([]);\r
                setStars(score);\r
              }}\r
              className="peer sr-only"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className={\`block px-0.5 text-3xl leading-none peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 \${score <= stars ? "text-amber-400" : "text-slate-200"}\`}\r
            >\r
              ★\r
            </span>\r
          </label>\r
        ))}\r
      </fieldset>\r
      {stars > 0 ? (\r
        <>\r
          <p className="text-sm text-slate-700">\r
            {good ? "좋았던 점을 골라 주세요" : "아쉬운 점을 골라 주세요"}\r
          </p>\r
          <RatingTags\r
            label={good ? "좋았던 점" : "아쉬운 점"}\r
            tags={good ? GOOD : BAD}\r
            selected={tags}\r
            onChange={setTags}\r
          />\r
        </>\r
      ) : null}\r
    </section>\r
  );\r
}\r
`;export{e as default};