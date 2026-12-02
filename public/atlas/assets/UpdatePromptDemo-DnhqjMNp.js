var e=`import { useState } from "react";\r
import { UpdatePrompt } from "@/shared/ui/patterns/update-prompt/UpdatePrompt";\r
\r
const KINDS = [\r
  ["optional", "선택 업데이트"],\r
  ["required", "필수 업데이트"],\r
] as const;\r
\r
export function UpdatePromptDemo() {\r
  const [kind, setKind] = useState<"optional" | "required">("optional");\r
  const [message, setMessage] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm">\r
      <div\r
        role="radiogroup"\r
        aria-label="업데이트 종류"\r
        className="grid grid-cols-2 rounded-lg bg-slate-200 p-0.5"\r
      >\r
        {KINDS.map(([value, label]) => (\r
          <button\r
            key={value}\r
            type="button"\r
            role="radio"\r
            aria-checked={kind === value}\r
            onClick={() => {\r
              setKind(value);\r
              setMessage("");\r
            }}\r
            className="rounded-md py-1 text-xs text-slate-600 aria-checked:bg-white aria-checked:font-medium aria-checked:text-slate-900"\r
          >\r
            {label}\r
          </button>\r
        ))}\r
      </div>\r
      {message ? null : (\r
        <UpdatePrompt\r
          kind={kind}\r
          version="4.2"\r
          notes={["사진을 한 번에 20장까지 올려요", "다크 모드 글자가 더 또렷해져요"]}\r
          onUpdate={() => setMessage("앱 스토어로 이동해 업데이트해요")}\r
          onLater={() => setMessage("설정 > 앱 정보에서 언제든 업데이트할 수 있어요")}\r
          labels={{\r
            optionalTitle: (version) => \`새 버전(\${version})이 나왔어요\`,\r
            requiredTitle: (version) => \`\${version} 버전으로 업데이트해야 쓸 수 있어요\`,\r
            requiredReason: "보안 문제를 고친 버전이라 이전 버전으로는 로그인할 수 없어요",\r
            update: "업데이트",\r
            later: "나중에",\r
          }}\r
        />\r
      )}\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};