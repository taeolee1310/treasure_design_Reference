var e=`import { useState } from "react";\r
import { Slide, type SlideFrom } from "@/shared/ui/patterns/slide/Slide";\r
\r
// The card sits against the edge it comes from, so it starts fully outside the box.\r
const ALIGN: Record<SlideFrom, string> = {\r
  bottom: "items-end justify-center",\r
  top: "items-start justify-center",\r
  left: "items-center justify-start",\r
  right: "items-center justify-end",\r
};\r
\r
const FROM: { value: SlideFrom; label: string }[] = [\r
  { value: "bottom", label: "아래에서" },\r
  { value: "top", label: "위에서" },\r
  { value: "left", label: "왼쪽에서" },\r
  { value: "right", label: "오른쪽에서" },\r
];\r
\r
export function SlideDemo() {\r
  const [from, setFrom] = useState<SlideFrom>("bottom");\r
  const [show, setShow] = useState(false);\r
\r
  return (\r
    <section className="w-full max-w-xs">\r
      <fieldset className="mb-3 grid grid-cols-4 gap-1 rounded-lg bg-slate-100 p-1 text-xs">\r
        <legend className="sr-only">나타나는 방향</legend>\r
        {FROM.map((item) => (\r
          <label\r
            key={item.value}\r
            className="cursor-pointer rounded-md py-1 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm"\r
          >\r
            <input\r
              type="radio"\r
              name="slide-from"\r
              className="sr-only"\r
              checked={from === item.value}\r
              onChange={() => setFrom(item.value)}\r
            />\r
            {item.label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className={\`flex h-32 overflow-hidden rounded-2xl bg-slate-100 \${ALIGN[from]}\`}>\r
        <Slide show={show} from={from}>\r
          <div className="p-3">\r
            <p className="rounded-xl bg-white px-4 py-3 text-sm text-slate-900 shadow">\r
              새 메시지 1개\r
            </p>\r
          </div>\r
        </Slide>\r
      </div>\r
      <button\r
        type="button"\r
        aria-pressed={show}\r
        onClick={() => setShow((value) => !value)}\r
        className="mt-3 rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"\r
      >\r
        {show ? "숨기기" : "보여 주기"}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};