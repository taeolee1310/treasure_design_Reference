var e=`import { useState } from "react";\r
import { OnboardingCarousel } from "@/shared/ui/patterns/onboarding-carousel/OnboardingCarousel";\r
\r
const SLIDES = [\r
  {\r
    title: "지출을 한곳에",\r
    body: "카드와 계좌 내역을 자동으로 모아요",\r
    art: <span className="block size-20 rounded-3xl bg-emerald-200" />,\r
  },\r
  {\r
    title: "예산 알림",\r
    body: "정한 금액을 넘기 전에 알려 드려요",\r
    art: <span className="block size-20 rounded-full bg-amber-200" />,\r
  },\r
  {\r
    title: "함께 쓰는 가계부",\r
    body: "가족과 같은 가계부를 나눠 써요",\r
    art: <span className="block h-20 w-24 rounded-3xl bg-sky-200" />,\r
  },\r
];\r
\r
export function OnboardingCarouselDemo() {\r
  const [done, setDone] = useState(false);\r
  return (\r
    <div className="h-72 w-64 overflow-hidden rounded-3xl border border-slate-200 bg-white">\r
      {done ? (\r
        <div\r
          role="status"\r
          className="grid h-full place-content-center justify-items-center gap-3 p-5 text-center"\r
        >\r
          <p className="text-base font-bold text-slate-900">가계부를 시작했어요</p>\r
          <button\r
            type="button"\r
            onClick={() => setDone(false)}\r
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"\r
          >\r
            처음부터\r
          </button>\r
        </div>\r
      ) : (\r
        <OnboardingCarousel\r
          slides={SLIDES}\r
          onFinish={() => setDone(true)}\r
          skipLabel="건너뛰기"\r
          nextLabel="다음"\r
          finishLabel="시작하기"\r
        />\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};