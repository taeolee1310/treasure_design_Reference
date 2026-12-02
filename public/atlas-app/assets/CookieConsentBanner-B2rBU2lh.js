var e=`export interface CookiePreferences {\r
  readonly analytics: boolean;\r
  readonly marketing: boolean;\r
}\r
\r
export interface CookieConsentBannerProps {\r
  readonly preferences: CookiePreferences;\r
  readonly onChange: (next: CookiePreferences) => void;\r
  readonly onAcceptAll: () => void;\r
  readonly onEssentialOnly: () => void;\r
  readonly onSave: () => void;\r
  readonly customizing: boolean;\r
  readonly onToggleCustomize: () => void;\r
}\r
\r
/**\r
 * Fair cookie consent banner giving equal visual weight to "Essential only" and "Accept all"\r
 * while allowing granular opt-in for analytics and marketing cookies.\r
 */\r
export function CookieConsentBanner({\r
  preferences,\r
  onChange,\r
  onAcceptAll,\r
  onEssentialOnly,\r
  onSave,\r
  customizing,\r
  onToggleCustomize,\r
}: CookieConsentBannerProps) {\r
  return (\r
    <section\r
      aria-label="쿠키 동의 설정"\r
      className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"\r
    >\r
      <div className="space-y-1">\r
        <h3 className="text-sm font-semibold text-slate-900">쿠키 사용 안내</h3>\r
        <p className="text-xs leading-relaxed text-slate-600">\r
          필수 쿠키 외에 분석·맞춤 추천 쿠키 사용 여부를 고를 수 있어요.\r
        </p>\r
      </div>\r
\r
      {customizing ? (\r
        <div className="space-y-2 rounded-xl bg-slate-50 p-2.5 text-xs">\r
          <label className="flex items-center justify-between text-slate-700">\r
            <span>분석 쿠키</span>\r
            <input\r
              type="checkbox"\r
              checked={preferences.analytics}\r
              onChange={(event) => onChange({ ...preferences, analytics: event.target.checked })}\r
            />\r
          </label>\r
          <label className="flex items-center justify-between text-slate-700">\r
            <span>맞춤 추천 쿠키</span>\r
            <input\r
              type="checkbox"\r
              checked={preferences.marketing}\r
              onChange={(event) => onChange({ ...preferences, marketing: event.target.checked })}\r
            />\r
          </label>\r
          <button\r
            type="button"\r
            onClick={onSave}\r
            className="w-full rounded-lg bg-slate-900 py-1.5 font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            선택 저장\r
          </button>\r
        </div>\r
      ) : (\r
        <div className="space-y-1.5">\r
          <div className="grid grid-cols-2 gap-2">\r
            <button\r
              type="button"\r
              onClick={onEssentialOnly}\r
              className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              필수만 허용\r
            </button>\r
            <button\r
              type="button"\r
              onClick={onAcceptAll}\r
              className="rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              모두 허용\r
            </button>\r
          </div>\r
          <button\r
            type="button"\r
            onClick={onToggleCustomize}\r
            className="w-full text-center text-xs text-slate-600 underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            항목별 설정\r
          </button>\r
        </div>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};