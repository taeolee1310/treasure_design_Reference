var e=`import { useId, type ReactNode } from "react";\r
\r
export interface ShareTarget {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly icon: ReactNode;\r
}\r
\r
export interface ShareSheetProps {\r
  readonly title: string;\r
  readonly url: string;\r
  /** Icon style people know from their platform: iOS box-and-arrow or Android three dots. */\r
  readonly platform: "ios" | "android";\r
  readonly open: boolean;\r
  readonly onOpenChange: (open: boolean) => void;\r
  /** Fallback targets when the device share sheet is not available. */\r
  readonly targets: readonly ShareTarget[];\r
  readonly onTarget: (id: string) => void;\r
  readonly shareLabel?: string;\r
  readonly closeLabel?: string;\r
}\r
\r
export function ShareIcon({ platform }: { readonly platform: "ios" | "android" }) {\r
  return platform === "ios" ? (\r
    <svg\r
      viewBox="0 0 24 24"\r
      aria-hidden="true"\r
      className="size-5 fill-none stroke-current stroke-2"\r
    >\r
      <path\r
        d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"\r
        strokeLinecap="round"\r
        strokeLinejoin="round"\r
      />\r
    </svg>\r
  ) : (\r
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">\r
      <circle cx="18" cy="5" r="2.5" />\r
      <circle cx="6" cy="12" r="2.5" />\r
      <circle cx="18" cy="19" r="2.5" />\r
      <path d="M8 11l8-5M8 13l8 5" className="fill-none stroke-current stroke-2" />\r
    </svg>\r
  );\r
}\r
\r
/**\r
 * Share button that opens the device's own share sheet (navigator.share) and falls\r
 * back to a small sheet of targets where that API is missing, such as most desktop\r
 * browsers. The icon follows the platform people use.\r
 */\r
export function ShareSheet({\r
  title,\r
  url,\r
  platform,\r
  open,\r
  onOpenChange,\r
  targets,\r
  onTarget,\r
  shareLabel = "공유",\r
  closeLabel = "닫기",\r
}: ShareSheetProps) {\r
  const id = useId();\r
\r
  async function share() {\r
    if (typeof navigator.share === "function") {\r
      try {\r
        await navigator.share({ title, url });\r
        return;\r
      } catch (error) {\r
        if (error instanceof DOMException && error.name === "AbortError") return;\r
      }\r
    }\r
    onOpenChange(true);\r
  }\r
\r
  return (\r
    <div className="relative">\r
      <button\r
        type="button"\r
        onClick={share}\r
        aria-expanded={open}\r
        aria-controls={id}\r
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"\r
      >\r
        <ShareIcon platform={platform} />\r
        {shareLabel}\r
      </button>\r
      {open ? (\r
        <section\r
          id={id}\r
          role="dialog"\r
          aria-label={shareLabel}\r
          onKeyDown={(event) => event.key === "Escape" && onOpenChange(false)}\r
          className="absolute right-0 bottom-full z-10 mb-2 w-60 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-slate-200"\r
        >\r
          <p className="truncate text-xs text-slate-500">{url}</p>\r
          <ul className="mt-2 grid grid-cols-3 gap-2">\r
            {targets.map((target, index) => (\r
              <li key={target.id}>\r
                <button\r
                  type="button"\r
                  autoFocus={index === 0}\r
                  onClick={() => onTarget(target.id)}\r
                  className="grid w-full justify-items-center gap-1 rounded-lg py-2 text-xs text-slate-700 hover:bg-slate-100"\r
                >\r
                  <span\r
                    aria-hidden="true"\r
                    className="grid size-9 place-items-center rounded-full bg-slate-100"\r
                  >\r
                    {target.icon}\r
                  </span>\r
                  {target.label}\r
                </button>\r
              </li>\r
            ))}\r
          </ul>\r
          <button\r
            type="button"\r
            onClick={() => onOpenChange(false)}\r
            className="mt-2 w-full rounded-lg py-1.5 text-xs text-slate-600 hover:bg-slate-100"\r
          >\r
            {closeLabel}\r
          </button>\r
        </section>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};