var e=`import { useState } from "react";\r
\r
import { Tag } from "@/shared/ui/patterns/tag/Tag";\r
\r
const INITIAL = [\r
  { label: "디자인", tone: "blue" },\r
  { label: "접근성", tone: "green" },\r
  { label: "초안", tone: "amber" },\r
] as const;\r
\r
export function TagDemo() {\r
  const [tags, setTags] = useState<readonly (typeof INITIAL)[number][]>(INITIAL);\r
\r
  return (\r
    <article className="w-full max-w-xs space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-sm font-semibold text-slate-900">버튼 문구 가이드</h3>\r
      <div className="flex flex-wrap gap-1.5">\r
        {tags.map((tag) => (\r
          <Tag\r
            key={tag.label}\r
            tone={tag.tone}\r
            removeLabel={(label) => \`\${label} 태그 빼기\`}\r
            onRemove={() => setTags((current) => current.filter((item) => item !== tag))}\r
          >\r
            {tag.label}\r
          </Tag>\r
        ))}\r
      </div>\r
      {tags.length < INITIAL.length ? (\r
        <button\r
          type="button"\r
          onClick={() => setTags(INITIAL)}\r
          className="text-xs text-slate-500 underline"\r
        >\r
          태그 되돌리기\r
        </button>\r
      ) : null}\r
    </article>\r
  );\r
}\r
`;export{e as default};