var e=`import { useState } from "react";\r
import { AchievementBadge } from "@/shared/ui/patterns/achievement-badge/AchievementBadge";\r
\r
export function AchievementBadgeDemo() {\r
  const [reviews, setReviews] = useState(4);\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">내 배지</h3>\r
      <ul className="mt-4 grid grid-cols-3 gap-2">\r
        <li>\r
          <AchievementBadge\r
            title="첫 주문"\r
            icon="★"\r
            progress={1}\r
            goal={1}\r
            earnedOn="11월 3일 획득"\r
            lockedLabel="잠김"\r
          />\r
        </li>\r
        <li>\r
          <AchievementBadge\r
            title="후기 다섯 개"\r
            icon="✎"\r
            progress={reviews}\r
            goal={5}\r
            earnedOn="오늘 획득"\r
            lockedLabel="잠김"\r
          />\r
        </li>\r
        <li>\r
          <AchievementBadge\r
            title="한 달 연속"\r
            icon="◆"\r
            progress={12}\r
            goal={30}\r
            lockedLabel="잠김"\r
          />\r
        </li>\r
      </ul>\r
      <p role="status" className="mt-3 h-4 text-center text-xs font-semibold text-amber-700">\r
        {reviews >= 5 ? "배지를 받았어요: 후기 다섯 개" : ""}\r
      </p>\r
      <button\r
        type="button"\r
        onClick={() => setReviews((value) => (value >= 5 ? 4 : value + 1))}\r
        className="mt-3 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {reviews >= 5 ? "처음부터" : "후기 쓰기"}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};