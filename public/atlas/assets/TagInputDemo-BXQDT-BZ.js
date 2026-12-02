var e=`import { useState } from "react";\r
\r
import { TagInput } from "@/shared/ui/patterns/tag-input/TagInput";\r
\r
export function TagInputDemo() {\r
  const [tags, setTags] = useState<readonly string[]>(["디자인"]);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-1.5">\r
      <TagInput\r
        label="관심 분야"\r
        tags={tags}\r
        onChange={setTags}\r
        maxTags={5}\r
        removeLabel={(tag) => \`\${tag} 삭제\`}\r
        announce={(tag, action) =>\r
          \`\${tag} 태그를 \${action === "added" ? "추가했어요" : "삭제했어요"}\`\r
        }\r
      />\r
      <p className="text-xs text-slate-500">Enter나 쉼표로 추가해요. 예: 개발, 마케팅</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};