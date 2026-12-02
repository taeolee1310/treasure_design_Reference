var e=`import { useState } from "react";\r
\r
export function SlidersDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [price, setPrice] = useState(50000);\r
  const [free, setFree] = useState(false);\r
  const [applied, setApplied] = useState<string | null>(null);\r
\r
  return (\r
    <section className="relative h-72 w-72 overflow-hidden rounded-3xl border border-slate-200 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-2">\r
        <h3 className="text-sm font-bold text-slate-900">상품 24개</h3>\r
        <button\r
          type="button"\r
          aria-label="필터"\r
          aria-expanded={open}\r
          onClick={() => setOpen(true)}\r
          className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"\r
        >\r
          <svg\r
            viewBox="0 0 24 24"\r
            aria-hidden="true"\r
            className="size-5 fill-none stroke-slate-800 stroke-2"\r
          >\r
            <path d="M4 7h16M4 17h16" strokeLinecap="round" />\r
            <circle cx="9" cy="7" r="2" className="fill-white" />\r
            <circle cx="15" cy="17" r="2" className="fill-white" />\r
          </svg>\r
        </button>\r
      </header>\r
      <p role="status" className="p-4 text-sm text-slate-600">\r
        {applied ?? "필터 없음"}\r
      </p>\r
      {open ? (\r
        <div className="absolute inset-0 flex items-end bg-slate-900/30">\r
          <form\r
            onSubmit={(event) => {\r
              event.preventDefault();\r
              setApplied(\`\${price.toLocaleString("ko-KR")}원 이하\${free ? ", 무료 배송" : ""}\`);\r
              setOpen(false);\r
            }}\r
            className="grid w-full gap-3 rounded-t-2xl bg-white p-4"\r
          >\r
            <label className="grid gap-1 text-sm">\r
              최대 가격 {price.toLocaleString("ko-KR")}원\r
              <input\r
                type="range"\r
                min={10000}\r
                max={100000}\r
                step={10000}\r
                value={price}\r
                onChange={(event) => setPrice(Number(event.target.value))}\r
              />\r
            </label>\r
            <label className="flex items-center gap-2 text-sm">\r
              <input\r
                type="checkbox"\r
                checked={free}\r
                onChange={(event) => setFree(event.currentTarget.checked)}\r
              />\r
              무료 배송만\r
            </label>\r
            <button\r
              type="submit"\r
              className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
            >\r
              적용\r
            </button>\r
          </form>\r
        </div>\r
      ) : null}\r
    </section>\r
  );\r
}\r
`;export{e as default};