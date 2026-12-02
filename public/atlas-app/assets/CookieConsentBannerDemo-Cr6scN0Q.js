var e=`import { useState } from "react";\r
\r
import {\r
  CookieConsentBanner,\r
  type CookiePreferences,\r
} from "@/shared/ui/patterns/cookie-consent-banner/CookieConsentBanner";\r
\r
export function CookieConsentBannerDemo() {\r
  const [preferences, setPreferences] = useState<CookiePreferences>({\r
    analytics: false,\r
    marketing: false,\r
  });\r
  const [customizing, setCustomizing] = useState(false);\r
  const [savedMessage, setSavedMessage] = useState<string | null>(null);\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-2">\r
      {savedMessage ? (\r
        <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4">\r
          <p role="status" className="text-xs font-medium text-emerald-700">\r
            {savedMessage}\r
          </p>\r
          <button\r
            type="button"\r
            onClick={() => {\r
              setSavedMessage(null);\r
              setCustomizing(false);\r
            }}\r
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            쿠키 설정 다시 열기\r
          </button>\r
        </div>\r
      ) : (\r
        <CookieConsentBanner\r
          preferences={preferences}\r
          customizing={customizing}\r
          onChange={setPreferences}\r
          onToggleCustomize={() => setCustomizing((value) => !value)}\r
          onEssentialOnly={() => {\r
            setPreferences({ analytics: false, marketing: false });\r
            setSavedMessage("필수 쿠키만 허용했어요.");\r
          }}\r
          onAcceptAll={() => {\r
            setPreferences({ analytics: true, marketing: true });\r
            setSavedMessage("모든 쿠키를 허용했어요.");\r
          }}\r
          onSave={() => setSavedMessage("선택한 쿠키 설정을 저장했어요.")}\r
        />\r
      )}\r
      <p className="sr-only">\r
        쿠키 사용 안내에서 필수만 허용, 모두 허용, 항목별 설정을 고를 수 있어요.\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};