var e=`import { useState } from "react";\r
import { ShareSheet } from "@/shared/ui/patterns/share-sheet/ShareSheet";\r
\r
const TARGETS = [\r
  { id: "copy", label: "링크 복사", icon: <span className="text-sm">⧉</span> },\r
  { id: "message", label: "메시지", icon: <span className="text-sm">✉</span> },\r
  { id: "mail", label: "이메일", icon: <span className="text-sm">@</span> },\r
];\r
const RESULT: Record<string, string> = {\r
  copy: "링크를 복사했어요",\r
  message: "메시지 앱을 열어요",\r
  mail: "메일 앱을 열어요",\r
};\r
\r
export function ShareSheetDemo() {\r
  const [platform, setPlatform] = useState<"ios" | "android">("ios");\r
  const [open, setOpen] = useState(false);\r
  const [result, setResult] = useState("");\r
\r
  return (\r
    <section className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-white p-5 pt-28">\r
      <fieldset className="flex gap-1 text-xs">\r
        <legend className="sr-only">아이콘 모양</legend>\r
        {(["ios", "android"] as const).map((value) => (\r
          <label\r
            key={value}\r
            className="cursor-pointer rounded-md border border-slate-200 px-2 py-1 has-checked:border-slate-900 has-checked:font-semibold"\r
          >\r
            <input\r
              type="radio"\r
              name="share-platform"\r
              className="sr-only"\r
              checked={platform === value}\r
              onChange={() => setPlatform(value)}\r
            />\r
            {value === "ios" ? "iOS" : "안드로이드"}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="flex items-center justify-between">\r
        <h3 className="text-sm font-bold text-slate-900">가을 산책 코스 5곳</h3>\r
        <ShareSheet\r
          title="가을 산책 코스 5곳"\r
          url="https://atlas.example/p/42"\r
          platform={platform}\r
          open={open}\r
          onOpenChange={setOpen}\r
          targets={TARGETS}\r
          shareLabel="공유"\r
          closeLabel="닫기"\r
          onTarget={(id) => {\r
            setOpen(false);\r
            setResult(RESULT[id] ?? "");\r
          }}\r
        />\r
      </div>\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {result}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};