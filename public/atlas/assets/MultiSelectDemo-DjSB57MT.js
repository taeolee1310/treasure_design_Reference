var e=`import { useState } from "react";\r
\r
import { MultiSelect } from "@/shared/ui/patterns/multi-select/MultiSelect";\r
\r
const TEAMS = ["디자인", "개발", "마케팅", "영업", "운영"] as const;\r
\r
export function MultiSelectDemo() {\r
  const [teams, setTeams] = useState<readonly string[]>([]);\r
\r
  return (\r
    <div className="w-full max-w-xs pb-44">\r
      <MultiSelect\r
        label="담당 팀"\r
        placeholder="팀을 고르세요"\r
        removeLabel={(team) => \`\${team} 빼기\`}\r
        summary={(count) => \`\${count}개 선택\`}\r
        options={TEAMS}\r
        selected={teams}\r
        onChange={setTeams}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};