var e=`import { useState } from "react";\r
\r
import { LockedContent } from "@/shared/ui/patterns/locked-content/LockedContent";\r
\r
const FREE =\r
  "작은 팀일수록 색과 글꼴부터 정리하는 편이 빠릅니다. 버튼을 만들 때마다 같은 질문을 반복하지 않게 되니까요.";\r
// In a real app the server sends this only after checking the membership.\r
const MEMBERS_ONLY =\r
  "다음은 간격입니다. 4의 배수로 시작하면 대부분의 화면을 충분히 맞출 수 있습니다.";\r
\r
export function LockedContentDemo() {\r
  const [unlocked, setUnlocked] = useState(false);\r
\r
  return (\r
    <article className="w-full max-w-sm space-y-2">\r
      <h3 className="text-sm font-semibold text-slate-900">디자인 시스템을 처음 만들 때</h3>\r
      {unlocked ? (\r
        <div className="space-y-2 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm leading-6 text-slate-700">\r
          <p>{FREE}</p>\r
          <p>{MEMBERS_ONLY}</p>\r
          <button\r
            type="button"\r
            onClick={() => setUnlocked(false)}\r
            className="text-xs text-slate-500 underline underline-offset-2"\r
          >\r
            잠금 다시 보기\r
          </button>\r
        </div>\r
      ) : (\r
        <LockedContent\r
          preview={<p>{FREE}</p>}\r
          title="멤버십 회원만 볼 수 있어요"\r
          description="월 4,900원으로 모든 글을 읽을 수 있어요."\r
          actionLabel="멤버십 시작하기"\r
          onUnlock={() => setUnlocked(true)}\r
        />\r
      )}\r
    </article>\r
  );\r
}\r
`;export{e as default};