var e=`import { useState } from "react";\r
\r
import { Listbox } from "@/shared/ui/patterns/listbox/Listbox";\r
\r
const SOUNDS = [\r
  { value: "default", label: "기본", description: "짧은 알림음" },\r
  { value: "bell", label: "맑은 종소리", description: "두 번 울려요" },\r
  { value: "vibrate", label: "짧은 진동", description: "소리 없이 진동만" },\r
  { value: "silent", label: "무음", description: "알림만 쌓여요" },\r
] as const;\r
\r
export function ListboxDemo() {\r
  const [sound, setSound] = useState<string>("default");\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <Listbox label="알림 소리" options={SOUNDS} value={sound} onChange={setSound} />\r
      <p className="text-xs text-slate-500">목록을 누른 뒤 ↑ ↓ 키로도 고를 수 있어요</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};