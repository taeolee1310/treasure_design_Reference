var e=`import { useState } from "react";\r
import { ResumePrompt } from "@/shared/ui/patterns/resume-prompt/ResumePrompt";\r
\r
export function ResumePromptDemo() {\r
  const [message, setMessage] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-5">\r
      {message ? null : (\r
        <ResumePrompt\r
          title="서울 야경 사진 강의"\r
          position="3강 12:40"\r
          progress={0.4}\r
          onResume={() => setMessage("3강 12:40부터 재생해요")}\r
          onRestart={() => setMessage("1강 처음부터 재생해요")}\r
          onDismiss={() => setMessage("홈 화면으로 돌아가요")}\r
          labels={{\r
            heading: "다시 오셨네요",\r
            stopped: (position) => \`\${position}에서 멈췄어요\`,\r
            resume: "이어서 보기",\r
            restart: "처음부터",\r
            dismiss: "닫기",\r
          }}\r
        />\r
      )}\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};