var e=`import { useState } from "react";\r
import { SlideToUnlock } from "@/shared/ui/patterns/slide-to-unlock/SlideToUnlock";\r
\r
export function SlideToUnlockDemo() {\r
  const [unlocked, setUnlocked] = useState(false);\r
\r
  return (\r
    <section className="grid h-72 w-full max-w-xs place-items-center rounded-3xl bg-gradient-to-b from-slate-800 to-indigo-900 p-6 text-center text-white">\r
      {unlocked ? (\r
        <div role="status" className="grid gap-3">\r
          <p className="text-lg font-semibold">잠금이 해제됐어요</p>\r
          <button\r
            type="button"\r
            onClick={() => setUnlocked(false)}\r
            className="rounded-full bg-white/15 px-4 py-2 text-sm"\r
          >\r
            다시 잠그기\r
          </button>\r
        </div>\r
      ) : (\r
        <>\r
          <div>\r
            <p className="text-5xl font-light tabular-nums">9:41</p>\r
            <p className="mt-1 text-sm text-white/80">11월 23일 월요일</p>\r
          </div>\r
          <SlideToUnlock\r
            label="잠금 해제"\r
            hint="밀어서 잠금 해제"\r
            onUnlock={() => setUnlocked(true)}\r
          />\r
        </>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};