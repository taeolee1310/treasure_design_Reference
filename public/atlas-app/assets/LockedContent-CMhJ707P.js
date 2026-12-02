var e=`import type { ReactNode } from "react";\r
\r
export interface LockedContentProps {\r
  /** The free part that everyone can read. Do not send the locked part to the client. */\r
  readonly preview: ReactNode;\r
  readonly title?: string;\r
  readonly description: string;\r
  readonly actionLabel: string;\r
  readonly onUnlock: () => void;\r
}\r
\r
/**\r
 * Shows the free beginning of a piece, fades it out, and explains what unlocks the rest.\r
 * The rest is not rendered at all (a blur over real text would still be readable by\r
 * screen readers and in the page source).\r
 */\r
export function LockedContent({\r
  preview,\r
  title = "멤버십 회원만 볼 수 있어요",\r
  description,\r
  actionLabel,\r
  onUnlock,\r
}: LockedContentProps) {\r
  return (\r
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <div className="relative max-h-28 overflow-hidden px-5 pt-4 text-sm leading-6 text-slate-700">\r
        {preview}\r
        <div\r
          aria-hidden="true"\r
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-white/0 to-white"\r
        />\r
      </div>\r
      <div className="border-t border-slate-100 px-5 py-4 text-center">\r
        <p className="text-sm font-semibold text-slate-900">{title}</p>\r
        <p className="mt-1 text-xs text-slate-500">{description}</p>\r
        <button\r
          type="button"\r
          onClick={onUnlock}\r
          className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
        >\r
          {actionLabel}\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};