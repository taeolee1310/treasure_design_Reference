var e=`import { useState } from "react";\r
import { ProfileSetup } from "@/shared/ui/patterns/profile-setup/ProfileSetup";\r
\r
const LABELS = {\r
  name: "닉네임",\r
  photo: "사진 선택",\r
  done: "완료",\r
  skip: "나중에 하기",\r
  hint: (min: number, max: number) => \`\${min}~\${max}자로 정해 주세요\`,\r
};\r
\r
export function ProfileSetupDemo() {\r
  const [result, setResult] = useState<string | null>(null);\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-5">\r
      {result === null ? (\r
        <>\r
          <h3 className="mb-4 text-base font-bold text-slate-900">프로필을 만들어요</h3>\r
          <ProfileSetup\r
            labels={LABELS}\r
            placeholder="하늘"\r
            onDone={(profile) => setResult(profile.name)}\r
            onSkip={() => setResult("")}\r
          />\r
        </>\r
      ) : (\r
        <div role="status" className="grid justify-items-center gap-3 py-10 text-center">\r
          <p className="text-base font-bold text-slate-900">\r
            {result ? <>{result} 님, 반가워요</> : "프로필은 나중에 만들 수 있어요"}\r
          </p>\r
          <button\r
            type="button"\r
            onClick={() => setResult(null)}\r
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
          >\r
            처음부터\r
          </button>\r
        </div>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};