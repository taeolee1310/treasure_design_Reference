var e=`import { useState } from "react";\r
\r
import { AlertBanner, type AlertBannerTone } from "@/shared/ui/patterns/alert-banner/AlertBanner";\r
\r
const MESSAGES: Record<AlertBannerTone, { title: string; body: string }> = {\r
  info: { title: "새 기능이 추가됐어요", body: "이제 프로젝트를 폴더별로 정리할 수 있어요." },\r
  success: { title: "결제 수단을 등록했어요", body: "다음 결제일부터 새 카드로 결제돼요." },\r
  warning: { title: "쿠폰 마감이 3일 남았어요", body: "11월 25일 자정까지 사용할 수 있어요." },\r
  error: { title: "결제에 실패했어요", body: "카드 한도를 확인한 뒤 다시 시도해 주세요." },\r
};\r
\r
const TONES = Object.keys(MESSAGES) as AlertBannerTone[];\r
\r
export function AlertBannerDemo() {\r
  const [tone, setTone] = useState<AlertBannerTone>("warning");\r
  const [dismissed, setDismissed] = useState(false);\r
  const message = MESSAGES[tone];\r
\r
  return (\r
    <div className="w-full max-w-md space-y-4">\r
      <div className="flex flex-wrap justify-center gap-1.5">\r
        {TONES.map((option) => (\r
          <button\r
            key={option}\r
            type="button"\r
            aria-pressed={option === tone}\r
            onClick={() => {\r
              setTone(option);\r
              setDismissed(false);\r
            }}\r
            className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
          >\r
            {option}\r
          </button>\r
        ))}\r
      </div>\r
      {dismissed ? (\r
        <button\r
          type="button"\r
          onClick={() => setDismissed(false)}\r
          className="block w-full text-center text-sm text-slate-500 underline underline-offset-2"\r
        >\r
          배너 다시 보기\r
        </button>\r
      ) : (\r
        <AlertBanner\r
          tone={tone}\r
          title={message.title}\r
          onDismiss={() => setDismissed(true)}\r
          dismissLabel="배너 닫기"\r
        >\r
          {message.body}\r
        </AlertBanner>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};