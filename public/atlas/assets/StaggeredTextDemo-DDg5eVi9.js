var e=`import { useState } from "react";\r
import { StaggeredText } from "@/shared/ui/patterns/staggered-text-reveal/StaggeredText";\r
\r
const LINES = ["작게 시작해서", "매일 조금씩", "끝까지 갑니다"];\r
\r
export function StaggeredTextDemo() {\r
  const [run, setRun] = useState(0);\r
  const [by, setBy] = useState<"line" | "word">("line");\r
  return (\r
    <section className="grid w-full max-w-sm gap-4">\r
      <StaggeredText\r
        key={\`\${run}-\${by}\`}\r
        lines={LINES}\r
        by={by}\r
        gap={by === "line" ? 140 : 70}\r
        className="text-3xl leading-tight font-bold text-slate-900"\r
      />\r
      <div className="flex items-center gap-2">\r
        <fieldset className="flex gap-1 text-xs">\r
          <legend className="sr-only">나누는 단위</legend>\r
          {(["line", "word"] as const).map((value) => (\r
            <label\r
              key={value}\r
              className="cursor-pointer rounded-md border border-slate-200 px-2 py-1 has-checked:border-slate-900 has-checked:font-semibold"\r
            >\r
              <input\r
                type="radio"\r
                name="stagger-by"\r
                className="sr-only"\r
                checked={by === value}\r
                onChange={() => setBy(value)}\r
              />\r
              {value === "line" ? "줄 단위" : "단어 단위"}\r
            </label>\r
          ))}\r
        </fieldset>\r
        <button\r
          type="button"\r
          onClick={() => setRun((value) => value + 1)}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"\r
        >\r
          다시 보기\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};