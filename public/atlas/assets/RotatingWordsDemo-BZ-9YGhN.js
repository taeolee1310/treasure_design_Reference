var e=`import { RotatingWords } from "@/shared/ui/patterns/rotating-words/RotatingWords";\r
\r
export function RotatingWordsDemo() {\r
  return (\r
    <section className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5">\r
      <p className="mb-2 text-xs text-slate-600">팀 협업 도구</p>\r
      <RotatingWords\r
        lead="함께 만드는"\r
        words={["디자인", "문서", "발표"]}\r
        pauseLabel="멈추기"\r
        playLabel="재생"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};