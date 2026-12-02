var e=`import { useCallback, useState } from "react";\r
import { StreamingText } from "@/shared/ui/patterns/streaming-text/StreamingText";\r
\r
const ANSWER =\r
  "다음 주 출시 일정을 확정했어요.\\n디자인 검토는 수요일에 해요.\\n남은 버그는 다섯 개예요.";\r
\r
export function StreamingTextDemo() {\r
  const [run, setRun] = useState(0);\r
  const [running, setRunning] = useState(false);\r
  const done = useCallback(() => setRunning(false), []);\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">\r
      <p className="max-w-[85%] self-end justify-self-end rounded-2xl rounded-br-sm bg-slate-900 px-3 py-2 text-sm text-white">\r
        회의록을 세 줄로 요약해 줘\r
      </p>\r
      <div className="min-h-24 rounded-2xl rounded-bl-sm bg-white px-3 py-2 shadow-sm">\r
        {run > 0 ? (\r
          <StreamingText\r
            key={run}\r
            text={ANSWER}\r
            running={running}\r
            onDone={done}\r
            chunk={2}\r
            interval={40}\r
          />\r
        ) : (\r
          <p className="text-sm text-slate-400">아직 답변이 없어요</p>\r
        )}\r
      </div>\r
      <button\r
        type="button"\r
        onClick={() => {\r
          if (running) {\r
            setRunning(false);\r
          } else {\r
            setRun((value) => value + 1);\r
            setRunning(true);\r
          }\r
        }}\r
        className="justify-self-start rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white"\r
      >\r
        {running ? "멈추기" : "답변 받기"}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};