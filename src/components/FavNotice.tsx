import { useState } from "react"
import { Heart } from "lucide-react"
import { FAV_STORAGE_NOTE, dismissFavNotice, useFavNotice } from "@/lib/favorites"

/**
 * 처음 찜했을 때 한 번 뜨는 안내. 찜이 이 브라우저에만 저장된다는 것을 알려 준다.
 * 초점을 빼앗지 않는 알림(role="status")이고, "알겠어요"를 누르면 다시 나오지 않는다.
 * 모바일에서는 맨 위로 버튼(오른쪽 아래 48px) 위로 띄워 겹치지 않게 한다.
 */
export function FavNotice() {
  const open = useFavNotice()
  const [leaving, setLeaving] = useState(false)
  if (!open) return null

  const close = () => {
    setLeaving(true)
    window.setTimeout(() => {
      dismissFavNotice()
      setLeaving(false)
    }, 150)
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-leaving={leaving || undefined}
      className="fixed bottom-[calc(76px+env(safe-area-inset-bottom))] left-1/2 z-[35] flex w-[min(420px,calc(100%-32px))] -translate-x-1/2 items-start gap-3 rounded-[14px] border border-line bg-surface p-4 shadow-card transition-[opacity,translate] duration-200 ease-out-strong starting:translate-y-2 starting:opacity-0 data-leaving:translate-y-2 data-leaving:opacity-0 data-leaving:duration-150 motion-reduce:translate-y-0 sm:bottom-[calc(24px+env(safe-area-inset-bottom))]"
    >
      <Heart aria-hidden size={18} strokeWidth={1.8} className="mt-0.5 flex-none fill-current text-accent" />
      <p className="flex-1 text-sm text-ink-2">{FAV_STORAGE_NOTE}</p>
      <button
        type="button"
        onClick={close}
        className="flex-none rounded-full border border-line-2 bg-surface px-3.5 py-2 text-[13px] font-semibold text-ink transition duration-150 ease-out-strong hover:border-accent active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        알겠어요
      </button>
    </div>
  )
}
