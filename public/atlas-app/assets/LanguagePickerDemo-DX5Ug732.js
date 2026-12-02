var e=`import { useState } from "react";\r
import { LanguagePicker } from "@/shared/ui/patterns/language-picker/LanguagePicker";\r
\r
const LANGUAGES = [\r
  { code: "ko", native: "한국어", local: "한국어" },\r
  { code: "en", native: "English", local: "영어" },\r
  { code: "ja", native: "日本語", local: "일본어" },\r
  { code: "zh", native: "中文", local: "중국어" },\r
  { code: "vi", native: "Tiếng Việt", local: "베트남어" },\r
  { code: "es", native: "Español", local: "스페인어" },\r
];\r
\r
export function LanguagePickerDemo() {\r
  const [language, setLanguage] = useState("ko");\r
  const current = LANGUAGES.find((item) => item.code === language);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">언어</h3>\r
      <LanguagePicker\r
        languages={LANGUAGES}\r
        value={language}\r
        onChange={setLanguage}\r
        legend="언어"\r
        searchLabel="언어 찾기"\r
        emptyLabel="찾는 언어가 없어요"\r
        searchPlaceholder="일본어, English"\r
      />\r
      <p role="status" className="text-xs text-slate-600">\r
        지금 언어: {current?.native} ({current?.local})\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};