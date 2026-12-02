var e=`import { useState } from "react";\r
import { TypeToConfirm } from "@/shared/ui/patterns/type-to-confirm/TypeToConfirm";\r
\r
export function TypeToConfirmDemo() {\r
  const [deleted, setDeleted] = useState(false);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      {deleted ? (\r
        <p role="status" className="text-sm text-slate-700">\r
          봄 사진첩을 지웠어요\r
        </p>\r
      ) : (\r
        <TypeToConfirm\r
          target="봄 사진첩"\r
          consequences={["사진 128장이 함께 지워져요", "공유받은 3명도 더 볼 수 없어요"]}\r
          onConfirm={() => setDeleted(true)}\r
          labels={{\r
            title: "사진첩을 지울까요?",\r
            prompt: (target) => \`지우려면 \${target}을 입력하세요\`,\r
            confirm: "영구 삭제",\r
          }}\r
        />\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};