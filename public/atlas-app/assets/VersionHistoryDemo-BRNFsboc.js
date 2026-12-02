var e=`import { useState } from "react";\r
import { VersionHistory, type Version } from "@/shared/ui/patterns/version-history/VersionHistory";\r
\r
const VERSIONS: readonly Version[] = [\r
  {\r
    id: "v3",\r
    time: "오늘 14:20",\r
    author: "하늘",\r
    summary: "숙소를 바꿈",\r
    body: "숙소: 성수동\\n일정: 서울숲, 뚝섬",\r
  },\r
  {\r
    id: "v2",\r
    time: "오늘 11:05",\r
    author: "민준",\r
    summary: "서울숲 추가",\r
    body: "숙소: 을지로\\n일정: 서울숲, 뚝섬",\r
  },\r
  {\r
    id: "v1",\r
    time: "어제 21:40",\r
    author: "하늘",\r
    summary: "처음 만듦",\r
    body: "숙소: 을지로\\n일정: 뚝섬",\r
  },\r
];\r
\r
export function VersionHistoryDemo() {\r
  const [versions, setVersions] = useState(VERSIONS);\r
  const [value, setValue] = useState("v3");\r
  const [message, setMessage] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <VersionHistory\r
        versions={versions}\r
        value={value}\r
        onSelect={(id) => {\r
          setValue(id);\r
          setMessage("");\r
        }}\r
        onRestore={(id) => {\r
          const source = versions.find((version) => version.id === id);\r
          if (!source) return;\r
          const restored = {\r
            ...source,\r
            id: \`restored-\${versions.length}\`,\r
            time: "방금",\r
            author: "나",\r
            summary: \`\${source.time} 버전으로 되돌림\`,\r
          };\r
          setVersions([restored, ...versions]);\r
          setValue(restored.id);\r
          setMessage(\`\${source.time} 버전으로 되돌렸어요\`);\r
        }}\r
        labels={{\r
          title: "버전 기록",\r
          current: "지금 버전",\r
          restore: "이 버전으로 되돌리기",\r
          note: "되돌려도 지금 내용은 기록에 남아요",\r
        }}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};