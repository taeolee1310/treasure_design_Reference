var e=`import { useState } from "react";\r
import {\r
  MotionSafe,\r
  usePrefersReducedMotion,\r
} from "@/shared/ui/patterns/reduced-motion/MotionSafe";\r
\r
const SLIDE_IN: Keyframe[] = [\r
  { transform: "translateX(110%)" },\r
  { transform: "translateX(-6%)", offset: 0.7 },\r
  { transform: "none" },\r
];\r
\r
export function MotionSafeDemo() {\r
  const system = usePrefersReducedMotion();\r
  const [preview, setPreview] = useState(system);\r
  const [count, setCount] = useState(0);\r
\r
  return (\r
    <section className="w-full max-w-xs">\r
      <div className="h-28 overflow-hidden rounded-2xl bg-slate-100 p-3">\r
        {count > 0 ? (\r
          <MotionSafe key={\`\${count}-\${preview}\`} full={SLIDE_IN} forceReduced={preview}>\r
            <p className="rounded-xl bg-white p-3 text-sm text-slate-900 shadow">\r
              새 메시지가 왔어요\r
            </p>\r
          </MotionSafe>\r
        ) : null}\r
      </div>\r
      <div className="mt-3 flex items-center justify-between">\r
        <label className="flex items-center gap-2 text-xs text-slate-700">\r
          <input\r
            type="checkbox"\r
            checked={preview}\r
            onChange={(event) => setPreview(event.currentTarget.checked)}\r
          />\r
          동작 줄이기\r
        </label>\r
        <button\r
          type="button"\r
          onClick={() => setCount((value) => value + 1)}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"\r
        >\r
          알림 보내기\r
        </button>\r
      </div>\r
      <p className="mt-2 text-xs text-slate-600">\r
        {preview ? "제자리에서 나타나요" : "옆에서 밀려 들어와요"}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};