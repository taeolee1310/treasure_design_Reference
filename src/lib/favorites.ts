import { useSyncExternalStore } from "react"
import { byName } from "@/lib/engine"

/** 찜한 사이트 이름 목록. 이 브라우저의 localStorage에만 저장한다(서버 없음). */
const KEY = "ui-ux-treasure:favs:v1"

const read = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]")
    // 목록에서 사라진 사이트 이름은 걸러낸다.
    return Array.isArray(v) ? v.filter((n): n is string => typeof n === "string" && n in byName) : []
  } catch {
    return []
  }
}

let favs: string[] = read()
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())

const subscribe = (f: () => void) => {
  subs.add(f)
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return
    favs = read()
    f()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    subs.delete(f)
    window.removeEventListener("storage", onStorage)
  }
}

/** 찜이 어디에 저장되는지 알려 주는 문장. 처음 찜할 때의 안내와 찜 목록 안내가 같은 문장을 쓴다. */
export const FAV_STORAGE_NOTE = "찜은 이 브라우저에만 저장돼요. 시크릿 모드나 다른 기기·브라우저에서는 보이지 않아요."

// 처음 찜할 때 한 번만 보여 주는 안내. "알겠어요"를 누르면 다시 나오지 않는다.
const NOTICE_KEY = "ui-ux-treasure:fav-notice:v1"
const noticeSeen = () => {
  try {
    return localStorage.getItem(NOTICE_KEY) === "1"
  } catch {
    return false
  }
}
let notice = false

export const toggleFav = (name: string) => {
  const adding = !favs.includes(name)
  favs = adding ? [...favs, name] : favs.filter((n) => n !== name)
  try {
    localStorage.setItem(KEY, JSON.stringify(favs))
  } catch {
    /* 저장이 막힌 환경에서는 이번 방문 동안만 유지된다 */
  }
  if (adding && !notice && !noticeSeen()) notice = true
  emit()
}

export const dismissFavNotice = () => {
  notice = false
  try {
    localStorage.setItem(NOTICE_KEY, "1")
  } catch {
    /* 저장이 막힌 환경에서는 다음 방문에 한 번 더 보인다 */
  }
  emit()
}

export const useFavs = () => useSyncExternalStore(subscribe, () => favs)
export const useFavNotice = () => useSyncExternalStore(subscribe, () => notice)
