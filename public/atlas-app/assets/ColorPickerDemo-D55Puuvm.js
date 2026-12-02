var e=`import { useState } from "react";\r
\r
import { ColorPicker } from "@/shared/ui/patterns/color-picker/ColorPicker";\r
\r
const COLORS = [\r
  { value: "#2563eb", name: "파랑" },\r
  { value: "#16a34a", name: "초록" },\r
  { value: "#ea580c", name: "주황" },\r
  { value: "#9333ea", name: "보라" },\r
  { value: "#475569", name: "회색" },\r
] as const;\r
\r
export function ColorPickerDemo() {\r
  const [color, setColor] = useState<string>("#2563eb");\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-4">\r
      <ColorPicker\r
        label="태그 색"\r
        colors={COLORS}\r
        value={color}\r
        onChange={setColor}\r
        customLabel="직접 고르기"\r
      />\r
      <p className="text-sm text-slate-600">\r
        미리 보기{" "}\r
        <span\r
          className="ml-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white"\r
          style={{ backgroundColor: color }}\r
        >\r
          디자인\r
        </span>\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};