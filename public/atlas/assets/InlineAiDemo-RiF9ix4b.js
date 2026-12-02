var e=`import { useState } from "react";\r
\r
import { InlineAiCommand } from "@/shared/ui/patterns/inline-ai/InlineAi";\r
\r
const ORIGINAL = "내일 회의는 자료 준비가 필요하므로 미리 공유 부탁드립니다.";\r
const SUGGESTIONS: Readonly<Record<string, string>> = {\r
  polish: "내일 회의 자료를 미리 공유해 주세요.",\r
  shorten: "내일 회의 자료 사전 공유 요청",\r
};\r
\r
const ACTIONS = [\r
  { id: "polish", label: "문장 다듬기" },\r
  { id: "shorten", label: "한 줄 요약" },\r
] as const;\r
\r
export function InlineAiDemo() {\r
  const [text, setText] = useState(ORIGINAL);\r
  const [open, setOpen] = useState(false);\r
  const [selectedId, setSelectedId] = useState<string | null>(null);\r
\r
  const preview = selectedId ? SUGGESTIONS[selectedId] : undefined;\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4">\r
      <p className="text-sm leading-relaxed text-slate-800">{text}</p>\r
      <InlineAiCommand\r
        open={open}\r
        actions={ACTIONS}\r
        preview={preview}\r
        onOpen={() => {\r
          setOpen(true);\r
          setSelectedId(null);\r
        }}\r
        onSelect={(id) => setSelectedId(id)}\r
        onApply={() => {\r
          if (preview) setText(preview);\r
          setOpen(false);\r
          setSelectedId(null);\r
        }}\r
        onCancel={() => {\r
          setOpen(false);\r
          setSelectedId(null);\r
        }}\r
      />\r
      <p className="sr-only">AI 요청으로 문장을 바로 적용하거나 취소할 수 있어요.</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};