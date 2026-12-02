var e=`import { useEffect, useRef, type ReactNode } from "react";\r
\r
export interface LightboxItem {\r
  readonly id: string;\r
  readonly caption: string;\r
  readonly content: ReactNode;\r
}\r
\r
export interface LightboxProps {\r
  readonly items: readonly LightboxItem[];\r
  /** Index of the open item, or null when closed. */\r
  readonly index: number | null;\r
  readonly onIndexChange: (index: number | null) => void;\r
  readonly closeLabel?: string;\r
  readonly prevLabel?: string;\r
  readonly nextLabel?: string;\r
  readonly counter?: (index: number, total: number) => string;\r
}\r
\r
/**\r
 * Picture shown large over the page (native modal <dialog>), with previous/next buttons,\r
 * ←/→ keys, a counter and Escape to close. Focus returns to the thumbnail that opened it.\r
 */\r
export function Lightbox({\r
  items,\r
  index,\r
  onIndexChange,\r
  closeLabel = "닫기",\r
  prevLabel = "이전 사진",\r
  nextLabel = "다음 사진",\r
  counter = (current, total) => \`\${current + 1} / \${total}\`,\r
}: LightboxProps) {\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
  const returnRef = useRef<HTMLElement | null>(null);\r
  const open = index !== null;\r
\r
  useEffect(() => {\r
    const dialog = dialogRef.current;\r
    if (!dialog) return;\r
    if (open && !dialog.open) {\r
      returnRef.current =\r
        document.activeElement instanceof HTMLElement ? document.activeElement : null;\r
      dialog.showModal();\r
      dialog.querySelector<HTMLButtonElement>("[data-autofocus]")?.focus();\r
    } else if (!open && dialog.open) {\r
      dialog.close();\r
      returnRef.current?.focus();\r
    }\r
  }, [open]);\r
\r
  const item = index !== null ? items[index] : undefined;\r
  const go = (next: number) => onIndexChange((next + items.length) % items.length);\r
  const buttonClass =\r
    "grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none";\r
\r
  return (\r
    <dialog\r
      ref={dialogRef}\r
      aria-label={item?.caption}\r
      onCancel={(event) => {\r
        event.preventDefault();\r
        onIndexChange(null);\r
      }}\r
      onKeyDown={(event) => {\r
        if (index === null) return;\r
        if (event.key === "ArrowRight") go(index + 1);\r
        if (event.key === "ArrowLeft") go(index - 1);\r
      }}\r
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-slate-950/85"\r
    >\r
      {item && index !== null ? (\r
        <div className="flex w-[min(90vw,28rem)] flex-col items-center gap-3 text-white">\r
          <div className="flex w-full items-center justify-between text-sm">\r
            <span aria-live="polite">{counter(index, items.length)}</span>\r
            <button\r
              type="button"\r
              data-autofocus\r
              aria-label={closeLabel}\r
              onClick={() => onIndexChange(null)}\r
              className={buttonClass}\r
            >\r
              <span aria-hidden="true">✕</span>\r
            </button>\r
          </div>\r
          <figure className="w-full">\r
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-800">\r
              {item.content}\r
            </div>\r
            <figcaption className="mt-2 text-center text-sm text-slate-200">\r
              {item.caption}\r
            </figcaption>\r
          </figure>\r
          <div className="flex gap-3">\r
            <button\r
              type="button"\r
              aria-label={prevLabel}\r
              onClick={() => go(index - 1)}\r
              className={buttonClass}\r
            >\r
              <span aria-hidden="true">‹</span>\r
            </button>\r
            <button\r
              type="button"\r
              aria-label={nextLabel}\r
              onClick={() => go(index + 1)}\r
              className={buttonClass}\r
            >\r
              <span aria-hidden="true">›</span>\r
            </button>\r
          </div>\r
        </div>\r
      ) : null}\r
    </dialog>\r
  );\r
}\r
`;export{e as default};