var e=`import { useState } from "react";\r
\r
import {\r
  FormattingToolbar,\r
  type FormatKey,\r
} from "@/shared/ui/patterns/formatting-toolbar/FormattingToolbar";\r
\r
export function FormattingToolbarDemo() {\r
  const [selected, setSelected] = useState(true);\r
  const [active, setActive] = useState<Record<FormatKey, boolean>>({\r
    bold: false,\r
    italic: false,\r
    code: false,\r
  });\r
\r
  const toggleFormat = (key: FormatKey) => {\r
    setActive((current) => ({ ...current, [key]: !current[key] }));\r
  };\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4">\r
      <div className="min-h-8">\r
        {selected ? (\r
          <FormattingToolbar active={active} onToggle={toggleFormat} />\r
        ) : (\r
          <p className="text-xs text-slate-400">강조할 단어를 누르면 서식 툴바가 열려요.</p>\r
        )}\r
      </div>\r
\r
      <p className="text-sm leading-relaxed text-slate-700">\r
        출시 공지의{" "}\r
        <button\r
          type="button"\r
          onClick={() => setSelected((value) => !value)}\r
          className={\`rounded px-1 transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${\r
            selected ? "bg-blue-100 text-blue-950" : "hover:bg-slate-100"\r
          } \${active.bold ? "font-bold" : ""} \${active.italic ? "italic" : ""} \${\r
            active.code ? "font-mono text-xs" : ""\r
          }\`}\r
        >\r
          핵심 일정\r
        </button>\r
        을 다시 확인해 주세요.\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};