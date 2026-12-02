var e=`import { useState } from "react";\r
\r
import { ToggleButton } from "@/shared/ui/patterns/toggle-button/ToggleButton";\r
\r
export function ToggleButtonDemo() {\r
  const [bold, setBold] = useState(false);\r
  const [italic, setItalic] = useState(false);\r
  const [underline, setUnderline] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white">\r
      <div\r
        role="toolbar"\r
        aria-label="글자 모양"\r
        className="flex gap-1 border-b border-slate-100 p-1.5"\r
      >\r
        <ToggleButton label="굵게" pressed={bold} onChange={setBold}>\r
          <span className="font-bold">B</span>\r
        </ToggleButton>\r
        <ToggleButton label="기울임" pressed={italic} onChange={setItalic}>\r
          <span className="font-serif italic">I</span>\r
        </ToggleButton>\r
        <ToggleButton label="밑줄" pressed={underline} onChange={setUnderline}>\r
          <span className="underline">U</span>\r
        </ToggleButton>\r
      </div>\r
      <p\r
        className={\`p-4 text-sm text-slate-800 \${bold ? "font-bold" : ""} \${italic ? "italic" : ""} \${underline ? "underline" : ""}\`}\r
      >\r
        오늘 회의는 3시에 시작해요\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};