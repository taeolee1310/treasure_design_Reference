var e=`import { useState } from "react";\r
\r
import { HeroSection } from "@/shared/ui/patterns/hero-section/HeroSection";\r
\r
export function HeroSectionDemo() {\r
  const [message, setMessage] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-md space-y-2">\r
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">\r
        <HeroSection\r
          title="회의록은 회의가 끝나기 전에"\r
          description="말하는 동안 요점과 할 일을 정리해 드려요. 팀 전체가 같은 기록을 봐요."\r
          primary={\r
            <button\r
              type="button"\r
              onClick={() => setMessage("무료로 시작했어요")}\r
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"\r
            >\r
              무료로 시작하기\r
            </button>\r
          }\r
          secondary={\r
            <button\r
              type="button"\r
              onClick={() => setMessage("소개 영상을 열었어요")}\r
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 underline underline-offset-2"\r
            >\r
              1분 소개 보기\r
            </button>\r
          }\r
          visual={\r
            <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-indigo-200 via-sky-200 to-emerald-200" />\r
          }\r
        />\r
      </div>\r
      <p role="status" className="min-h-4 text-center text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};