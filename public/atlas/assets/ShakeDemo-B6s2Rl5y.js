var e=`import { useId, useState, type FormEvent } from "react";\r
import { Shake } from "@/shared/ui/patterns/shake-on-error/Shake";\r
\r
const PASSWORD = "1234";\r
\r
export function ShakeDemo() {\r
  const id = useId();\r
  const [value, setValue] = useState("");\r
  const [attempt, setAttempt] = useState(0);\r
  const [result, setResult] = useState<"idle" | "wrong" | "ok">("idle");\r
\r
  function submit(event: FormEvent) {\r
    event.preventDefault();\r
    if (value === PASSWORD) {\r
      setResult("ok");\r
    } else {\r
      setResult("wrong");\r
      setAttempt((count) => count + 1);\r
    }\r
  }\r
\r
  return (\r
    <form onSubmit={submit} className="grid w-full max-w-xs gap-2">\r
      <label htmlFor={id} className="text-sm font-medium text-slate-900">\r
        비밀번호\r
      </label>\r
      <div className="flex gap-2">\r
        <Shake trigger={attempt}>\r
          <input\r
            id={id}\r
            type="password"\r
            inputMode="numeric"\r
            value={value}\r
            placeholder="1234"\r
            aria-invalid={result === "wrong"}\r
            aria-describedby={\`\${id}-message\`}\r
            onChange={(event) => {\r
              setValue(event.target.value);\r
              setResult("idle");\r
            }}\r
            className="w-40 rounded-lg border border-slate-300 px-3 py-2 text-sm aria-invalid:border-rose-500 aria-invalid:ring-2 aria-invalid:ring-rose-500/20"\r
          />\r
        </Shake>\r
        <button type="submit" className="rounded-lg bg-slate-900 px-3 text-sm text-white">\r
          확인\r
        </button>\r
      </div>\r
      <p\r
        id={\`\${id}-message\`}\r
        role="status"\r
        className={\`h-4 text-xs \${result === "wrong" ? "text-rose-600" : "text-emerald-700"}\`}\r
      >\r
        {result === "wrong" ? "비밀번호가 맞지 않아요" : result === "ok" ? "확인했어요" : ""}\r
      </p>\r
    </form>\r
  );\r
}\r
`;export{e as default};