var e=`import { useState } from "react";\r
import { WelcomeScreen } from "@/shared/ui/patterns/welcome-screen/WelcomeScreen";\r
\r
export function WelcomeScreenDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [result, setResult] = useState("");\r
\r
  function close(message: string) {\r
    setOpen(false);\r
    setResult(message);\r
  }\r
\r
  return (\r
    <div className="grid w-64 justify-items-center gap-3 rounded-3xl border border-slate-200 bg-white p-6 text-center">\r
      <p className="text-sm text-slate-600">처음 방문한 사람에게 한 번 보여 줘요</p>\r
      <button\r
        type="button"\r
        onClick={() => setOpen(true)}\r
        className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white"\r
      >\r
        환영 화면 열기\r
      </button>\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {result}\r
      </p>\r
      <WelcomeScreen\r
        open={open}\r
        title="환영해요"\r
        body="할 일을 한곳에서 정리해요"\r
        art={<span className="mx-auto block size-14 rounded-2xl bg-sky-200" />}\r
        startLabel="시작하기"\r
        exploreLabel="먼저 둘러볼게요"\r
        onStart={() => close("시작했어요")}\r
        onExplore={() => close("둘러보는 중이에요")}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};