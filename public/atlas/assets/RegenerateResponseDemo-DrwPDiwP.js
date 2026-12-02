var e=`import { useState } from "react";\r
import { RegenerateResponse } from "@/shared/ui/patterns/regenerate-response/RegenerateResponse";\r
\r
const IDEAS = ["숲속 한 접시", "토요일 아침", "서울숲 키친", "느린 브런치"];\r
const LABELS = {\r
  previous: "이전 답변",\r
  next: "다음 답변",\r
  regenerate: "다시 생성",\r
  generating: "새 답변을 만드는 중",\r
  position: (index: number, total: number) => \`\${index} / \${total}\`,\r
};\r
\r
export function RegenerateResponseDemo() {\r
  const [versions, setVersions] = useState<readonly string[]>([IDEAS[0]!]);\r
  const [current, setCurrent] = useState(0);\r
  const [generating, setGenerating] = useState(false);\r
\r
  function regenerate() {\r
    setGenerating(true);\r
    window.setTimeout(() => {\r
      const next = [...versions, IDEAS[versions.length % IDEAS.length]!];\r
      setVersions(next);\r
      setCurrent(next.length - 1);\r
      setGenerating(false);\r
    }, 900);\r
  }\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">\r
      <p className="max-w-[85%] justify-self-end rounded-2xl rounded-br-sm bg-slate-900 px-3 py-2 text-sm text-white">\r
        브런치 가게 이름 지어 줘\r
      </p>\r
      <RegenerateResponse\r
        versions={versions}\r
        current={current}\r
        onCurrentChange={setCurrent}\r
        onRegenerate={regenerate}\r
        generating={generating}\r
        labels={LABELS}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};