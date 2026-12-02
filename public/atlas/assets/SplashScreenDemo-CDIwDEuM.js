var e=`import { useEffect, useState } from "react";\r
import { SplashScreen } from "@/shared/ui/patterns/splash-screen/SplashScreen";\r
\r
function App({ onRestart }: { readonly onRestart: () => void }) {\r
  const [ready, setReady] = useState(false);\r
  useEffect(() => {\r
    const timer = window.setTimeout(() => setReady(true), 1200);\r
    return () => window.clearTimeout(timer);\r
  }, []);\r
\r
  return (\r
    <SplashScreen\r
      ready={ready}\r
      minMs={600}\r
      label="앱을 준비하는 중"\r
      logo={\r
        <span className="grid justify-items-center gap-2">\r
          <span className="size-12 rounded-2xl bg-amber-400" />\r
          <span className="text-lg font-bold">동네가게</span>\r
        </span>\r
      }\r
    >\r
      <div className="grid h-full content-start gap-3 bg-white p-4">\r
        <h3 className="text-base font-bold text-slate-900">오늘의 추천</h3>\r
        <span className="h-20 rounded-xl bg-amber-100" />\r
        <span className="h-20 rounded-xl bg-sky-100" />\r
        <button\r
          type="button"\r
          onClick={onRestart}\r
          className="justify-self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
        >\r
          앱 다시 열기\r
        </button>\r
      </div>\r
    </SplashScreen>\r
  );\r
}\r
\r
export function SplashScreenDemo() {\r
  const [run, setRun] = useState(0);\r
  return (\r
    <div className="h-72 w-48 overflow-hidden rounded-3xl border border-slate-200">\r
      <App key={run} onRestart={() => setRun((value) => value + 1)} />\r
    </div>\r
  );\r
}\r
`;export{e as default};