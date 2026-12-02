/**
 * 보물창고와 UI 용어 사전을 한 문서 안에서 오가게 하는 바깥 틀.
 *
 * 구조
 * - 사이트는 언제나 보물창고 문서(/)로 열린다. UI 용어 사전 앱은 /atlas-app/에 있고, 이 파일이 만든
 *   iframe 안에서 처음부터 미리 불러 둔다. 탭을 누르면 새로 불러오지 않고 보이는 화면만 바꾼다.
 *   그래서 각 화면의 스크롤·검색어·열어 본 항목이 그대로 남는다.
 * - 주소창은 /(보물창고)와 /atlas/...(UI 용어 사전)을 쓴다. iframe 안의 /atlas-app/... 주소와 서로 맞춘다.
 *   /atlas/...로 바로 들어오거나 새로고침해도 같은 화면이 열린다(vercel.json이 /atlas/...를 /index.html로 보냄).
 *
 * 요소
 * - <site-tabs>: 맨 위에 떠 있는 글래스 노치 탭. 맨 위 근처이거나 위로 스크롤하면 보이고, 아래로 스크롤하면 숨는다.
 *   보이는 동안 --site-notch-space(56px)를 두 문서에 넣어, 고정 바가 노치 아래에 붙게 한다.
 * - <back-to-top>: 페이지를 절반 넘게 내리면 오른쪽 아래에 나타나는 맨 위로 버튼. 각 문서가 하나씩 갖는다.
 * - iframe 안(UI 용어 사전)에서는 노치를 그리지 않고, 맨 위 자리(56px)와 맨 위로 버튼만 둔다.
 *
 * 다크 모드: 지금 보이는 화면의 <html data-theme>(UI 용어 사전의 테마 전환)가 있으면 그것, 없으면 OS 설정.
 */
;(() => {
  if (customElements.get("site-tabs")) return

  const EMBEDDED = window.top !== window
  const APP_BASE = "/atlas-app"
  const TABS = [
    { id: "treasure", label: "보물창고", href: "/" },
    { id: "atlas", label: "UI 용어 사전", href: "/atlas/" },
  ]
  const NOTCH_SPACE = 56
  const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)"
  const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)"

  // /atlas-app/...을 iframe 밖에서 직접 열면 같은 화면의 바깥 주소(/atlas/...)로 보낸다.
  if (!EMBEDDED && (location.pathname === APP_BASE || location.pathname.startsWith(`${APP_BASE}/`))) {
    location.replace(`/atlas${location.pathname.slice(APP_BASE.length) || "/"}${location.search}${location.hash}`)
    return
  }

  // 두 요소가 같이 쓰는 색.
  const palette = `
    :host { --ink: #1b1a17; --muted: #7a766d; --line: rgba(27, 26, 23, 0.1); --line-strong: rgba(27, 26, 23, 0.2);
      --surface: #fffdf9; --accent: #d9480f; --shadow: 0 8px 24px -8px rgba(27, 26, 23, 0.25);
      font-family: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif; }
    :host([dark]) { --ink: #f3f0e8; --muted: #928e84; --line: rgba(243, 240, 232, 0.12); --line-strong: rgba(243, 240, 232, 0.22);
      --surface: #1b1a18; --accent: #ff8a4c; --shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.6); }
  `

  /* 바깥 요소(<site-tabs>)는 위치만 맡는다. 두 앱의 기본 초기화(* { padding: 0; border: 0 })가 바깥 요소의
     여백·테두리를 지우기 때문에, 캡슐 모양은 Shadow DOM 안의 nav가 맡는다. */
  const tabsCss = `
    :host { position: fixed; z-index: 50; top: calc(8px + env(safe-area-inset-top)); left: 50%; transform: translateX(-50%); display: block;
      --tab-muted: #5f5b53; --glass: rgba(255, 253, 249, 0.72); --glass-edge: rgba(255, 255, 255, 0.75); --glass-hi: rgba(255, 255, 255, 0.9);
      --glass-shadow: 0 10px 30px -12px rgba(27, 26, 23, 0.35), 0 1px 2px rgba(27, 26, 23, 0.06); --seg: rgba(255, 255, 255, 0.92);
      transition: transform 250ms ${EASE_OUT}, opacity 200ms ease; }
    :host([dark]) { --tab-muted: #c9c5ba; --glass: rgba(27, 26, 24, 0.72); --glass-edge: rgba(243, 240, 232, 0.12); --glass-hi: rgba(243, 240, 232, 0.1);
      --glass-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.7), 0 1px 2px rgba(0, 0, 0, 0.3); --seg: rgba(243, 240, 232, 0.16); }
    @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
      :host { --glass: rgba(255, 253, 249, 0.94); } :host([dark]) { --glass: rgba(27, 26, 24, 0.94); } }
    :host([tucked]) { transform: translate(-50%, calc(-100% - 16px)); opacity: 0; pointer-events: none; }
    nav { box-sizing: border-box; height: 40px; padding: 4px; border-radius: 999px;
      background: var(--glass); border: 1px solid var(--glass-edge);
      -webkit-backdrop-filter: blur(18px) saturate(1.6); backdrop-filter: blur(18px) saturate(1.6);
      box-shadow: var(--glass-shadow), inset 0 1px 0 var(--glass-hi); }
    .track { position: relative; height: 100%; }
    .row { display: flex; gap: 2px; height: 100%; }
    .row > * { position: relative; display: flex; align-items: center; height: 100%; padding: 0 14px; border-radius: 999px;
      font-size: 14px; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap; text-decoration: none; }
    a { color: var(--tab-muted); transition: color 150ms ease; -webkit-tap-highlight-color: transparent; }
    a::before { content: ""; position: absolute; inset: -7px -1px; } /* 누르는 영역을 44px로 */
    a:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
    @media (hover: hover) and (pointer: fine) { a:not([aria-current="page"]):hover { color: var(--ink); } }
    /* 선택 표시: 활성 상태로 칠한 복사본을 지금 탭 자리만 보이게 잘라 둔다. 탭을 바꾸면 자르는 위치만 움직여서
       배경과 글자색이 한 덩어리로 같이 넘어간다. */
    .copy { position: absolute; inset: 0; pointer-events: none; border-radius: 999px; background: var(--seg); color: var(--ink);
      clip-path: inset(0 100% 0 0 round 999px); transition: clip-path 250ms ${EASE_IN_OUT}; }
    @media (prefers-reduced-motion: reduce) {
      :host { transition: opacity 150ms ease; } :host([tucked]) { transform: translateX(-50%); } .copy { transition: none; } }
  `

  // 크기·위치는 UI 용어 사전의 원래 버튼과 같다: 48px 원형, 오른쪽 아래 16px(640px 이상 24px), 안전 영역만큼 더 띄운다.
  const topCss = `
    :host { position: fixed; z-index: 30; right: calc(16px + env(safe-area-inset-right)); bottom: calc(16px + env(safe-area-inset-bottom)); }
    @media (min-width: 640px) { :host { right: calc(24px + env(safe-area-inset-right)); bottom: calc(24px + env(safe-area-inset-bottom)); } }
    button { display: grid; place-items: center; width: 48px; height: 48px; padding: 0; border-radius: 50%; border: 1px solid var(--line-strong);
      background: var(--surface); color: var(--ink); box-shadow: var(--shadow); cursor: pointer; -webkit-tap-highlight-color: transparent;
      opacity: 0; visibility: hidden; transform: translateY(8px) scale(0.96);
      transition: opacity 200ms ${EASE_OUT}, transform 200ms ${EASE_OUT}, visibility 0s linear 200ms, background-color 150ms ease; }
    :host([shown]) button { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
    :host([shown]) button:active { transform: scale(0.94); transition-duration: 120ms; }
    button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    @media (hover: hover) and (pointer: fine) { button:hover { background: color-mix(in srgb, var(--ink) 6%, var(--surface)); } }
    @media (prefers-reduced-motion: reduce) { button, :host([shown]) button, :host([shown]) button:active { transform: none; } }
    svg { width: 20px; height: 20px; }
  `

  // 보물창고 문서 쪽: UI 용어 사전 iframe의 자리와 화면 바꾸기. 바뀔 때 iframe만 150ms 동안 나타나고 사라진다.
  const shellCss = `
    #site-atlas-frame { position: fixed; inset: 0; z-index: 40; width: 100%; height: 100%; border: 0; display: block;
      background: transparent; color-scheme: normal; opacity: 0; visibility: hidden; pointer-events: none;
      transition: opacity 150ms ${EASE_OUT}, visibility 0s linear 150ms; }
    html[data-site-tab="atlas"] #site-atlas-frame { opacity: 1; visibility: visible; pointer-events: auto; transition-delay: 0s; }
    html[data-site-tab="atlas"], html[data-site-tab="atlas"] body { overflow: hidden; }
    html[data-site-tab="atlas"] body > back-to-top { display: none; }
    @media (prefers-reduced-motion: reduce) { #site-atlas-frame { transition: none; } }
  `

  const darkQuery = matchMedia("(prefers-color-scheme: dark)")
  const reduceQuery = matchMedia("(prefers-reduced-motion: reduce)")

  /** 페이지를 절반 넘게 내렸는지. 두 화면 높이도 안 되는 짧은 페이지에서는 나타나지 않는다. */
  const pastHalf = (win) => {
    const max = win.document.documentElement.scrollHeight - win.innerHeight
    return max >= win.innerHeight && win.scrollY / max >= 0.5
  }

  const spacer = () => {
    const el = document.createElement("div")
    el.setAttribute("data-site-notch-spacer", "")
    el.setAttribute("aria-hidden", "true")
    el.style.height = `calc(${NOTCH_SPACE}px + env(safe-area-inset-top))`
    return el
  }

  class BackToTop extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode: "open" })
      root.innerHTML =
        `<style>${palette}${topCss}</style>` +
        `<button type="button" aria-label="맨 위로" title="맨 위로"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">` +
        `<path d="M9.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1-1.4 1.4L11 7.4V16a1 1 0 1 1-2 0V7.4l-3.3 3.3a1 1 0 0 1-1.4-1.4l5-5Z"/></svg></button>`
      const syncTheme = () => {
        const theme = document.documentElement.dataset.theme
        this.toggleAttribute("dark", theme ? theme === "dark" : darkQuery.matches)
      }
      syncTheme()
      darkQuery.addEventListener("change", syncTheme)
      new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })

      let frame = 0
      const update = () => {
        frame = 0
        this.toggleAttribute("shown", pastHalf(window))
      }
      const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
      window.addEventListener("scroll", schedule, { passive: true })
      window.addEventListener("resize", schedule)
      // 목록을 펼치거나 카테고리를 바꾸면 페이지 높이가 달라지니 그때도 다시 잰다.
      new ResizeObserver(schedule).observe(document.body)
      update()

      root.querySelector("button").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reduceQuery.matches ? "instant" : "smooth" })
        // 키보드 사용자가 맨 위에서 이어 갈 수 있게 페이지 제목으로 초점을 옮긴다.
        const heading = document.querySelector("main h1, h1")
        if (heading) {
          if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1")
          heading.focus({ preventScroll: true })
        }
      })
    }
  }

  // iframe 안(UI 용어 사전): 노치는 바깥 문서가 그리므로 자리(56px)와 맨 위로 버튼만 둔다.
  class EmbeddedTabs extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready) return
      this.dataset.ready = "1"
      this.style.display = "none"
      this.before(spacer())
      if (!document.querySelector("back-to-top")) document.body.append(document.createElement("back-to-top"))
    }
  }

  class SiteTabs extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode: "open" })
      root.innerHTML =
        `<style>${palette}${tabsCss}</style><nav aria-label="사이트 구역"><div class="track">` +
        `<div class="row">` +
        TABS.map((t) => `<a href="${t.href}" data-tab="${t.id}">${t.label}</a>`).join("") +
        `</div><div class="row copy" aria-hidden="true">` +
        TABS.map((t) => `<span>${t.label}</span>`).join("") +
        `</div></div></nav>`
      this.before(spacer())
      if (!document.querySelector("back-to-top")) document.body.append(document.createElement("back-to-top"))

      const shellStyle = document.createElement("style")
      shellStyle.textContent = shellCss
      document.head.append(shellStyle)

      const track = root.querySelector(".track")
      const copy = root.querySelector(".copy")
      const links = [...root.querySelectorAll("a[data-tab]")]
      let active = location.pathname === "/atlas" || location.pathname.startsWith("/atlas/") ? "atlas" : "treasure"

      // ── UI 용어 사전 iframe ───────────────────────────────────────────────
      // 처음 들어온 화면이 UI 용어 사전이면 그 주소로, 아니면 첫 화면을 미리 불러 둔다.
      const frame = document.createElement("iframe")
      frame.id = "site-atlas-frame"
      frame.title = "UI 용어 사전"
      const initialAtlasPath = active === "atlas" ? location.pathname.slice("/atlas".length) || "/" : "/"
      frame.src = `${APP_BASE}${initialAtlasPath}${active === "atlas" ? location.search + location.hash : ""}`
      document.body.append(frame)
      const atlasWin = () => frame.contentWindow
      /** iframe 안의 지금 주소를 바깥 주소(/atlas/...)로 바꾼다. */
      const atlasOuterPath = () => {
        try {
          const l = atlasWin().location
          if (!l.pathname.startsWith(APP_BASE)) return "/atlas/"
          return `/atlas${l.pathname.slice(APP_BASE.length) || "/"}${l.search}${l.hash}`
        } catch {
          return "/atlas/"
        }
      }
      let treasureTitle = document.title
      const syncUrl = (mode) => {
        const url = active === "atlas" ? atlasOuterPath() : "/"
        if (url !== location.pathname + location.search + location.hash) history[mode]({ siteTab: active }, "", url)
        if (active === "atlas") {
          try { document.title = atlasWin().document.title || "UI 용어 사전" } catch { /* 아직 불러오는 중 */ }
        } else document.title = treasureTitle
      }

      // ── 색 테마: 지금 보이는 화면을 따른다 ───────────────────────────────
      const visibleDoc = () => {
        if (active !== "atlas") return document
        try { return atlasWin().document } catch { return document }
      }
      const syncTheme = () => {
        const theme = visibleDoc().documentElement?.dataset.theme
        this.toggleAttribute("dark", theme ? theme === "dark" : darkQuery.matches)
      }
      darkQuery.addEventListener("change", syncTheme)

      // ── 노치 숨기기: 지금 보이는 화면의 스크롤을 따른다 ─────────────────
      const setSpace = (value) => {
        document.documentElement.style.setProperty("--site-notch-space", value)
        try { atlasWin().document.documentElement.style.setProperty("--site-notch-space", value) } catch { /* 아직 불러오는 중 */ }
      }
      const tuck = (tucked) => {
        if (tucked && this.matches(":focus-within")) tucked = false
        this.toggleAttribute("tucked", tucked)
        setSpace(tucked ? "0px" : `${NOTCH_SPACE}px`)
      }
      const scrollers = new Map() // 화면별 마지막 스크롤 위치
      const onScroll = (id, win) => {
        let rafId = 0
        return () => {
          if (id !== active || rafId) return
          rafId = requestAnimationFrame(() => {
            rafId = 0
            const y = win.scrollY
            if (!scrollers.has(id)) scrollers.set(id, 0)
            const last = scrollers.get(id)
            if (y < 80) tuck(false)
            else if (y > last + 6) tuck(true)
            else if (y < last - 6) tuck(false)
            else return
            scrollers.set(id, y)
          })
        }
      }
      window.addEventListener("scroll", onScroll("treasure", window), { passive: true })
      root.querySelector("nav").addEventListener("focusin", () => tuck(false))

      // iframe이 (다시) 불러와질 때마다: 주소 맞추기, 스크롤·테마 따라가기, 안에서 누른 /atlas 링크 처리.
      frame.addEventListener("load", () => {
        let win, doc
        try { win = atlasWin(); doc = win.document } catch { return }
        win.addEventListener("scroll", onScroll("atlas", win), { passive: true })
        new MutationObserver(syncTheme).observe(doc.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
        doc.documentElement.style.setProperty("--site-notch-space", this.hasAttribute("tucked") ? "0px" : `${NOTCH_SPACE}px`)
        // UI 용어 사전 안에서 화면이 바뀌면(앱 안 이동) 바깥 주소도 따라 바꾼다.
        for (const name of ["pushState", "replaceState"]) {
          const original = win.history[name].bind(win.history)
          win.history[name] = (...args) => {
            const result = original(...args)
            if (active === "atlas") syncUrl("replaceState")
            return result
          }
        }
        win.addEventListener("popstate", () => active === "atlas" && syncUrl("replaceState"))
        new MutationObserver(() => active === "atlas" && syncUrl("replaceState")).observe(doc.querySelector("title") ?? doc.head, { childList: true, characterData: true, subtree: true })
        if (active === "atlas") syncUrl("replaceState")
        syncTheme()
      })

      // ── 선택 표시 ────────────────────────────────────────────────────────
      const place = (id, animate) => {
        const link = root.querySelector(`a[data-tab="${id}"]`)
        if (!link) return
        const left = link.offsetLeft
        const right = track.clientWidth - left - link.offsetWidth
        copy.style.transition = animate ? "" : "none"
        copy.style.clipPath = `inset(0 ${right}px 0 ${left}px round 999px)`
      }
      // 탭 폭은 글꼴에 따라 달라지므로, 글꼴이 바뀌어 폭이 달라지면 튀지 않게 부드럽게 따라간다.
      let measured = false
      new ResizeObserver(() => {
        place(active, measured)
        measured = true
      }).observe(track)

      // ── 화면 바꾸기 ──────────────────────────────────────────────────────
      const show = (id, { push = true } = {}) => {
        if (id === active && push) return
        const leaving = active
        if (leaving === "treasure") scrollers.set("treasure", window.scrollY)
        active = id
        document.documentElement.dataset.siteTab = id
        links.forEach((a) => (a.dataset.tab === id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")))
        place(id, true)
        if (id === "treasure") {
          // iframe을 숨기며 잠갔던 스크롤을 풀고, 보던 자리로 돌려놓는다.
          const y = scrollers.get("treasure") ?? 0
          requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }))
          tuck(false)
        } else {
          tuck(false)
          // 키보드로 탭을 바꿨다면 초점을 UI 용어 사전 안으로 옮긴다.
          if (root.activeElement) requestAnimationFrame(() => frame.focus())
        }
        syncTheme()
        if (push) syncUrl("pushState")
        else syncUrl("replaceState")
      }
      links.forEach((a) =>
        a.addEventListener("click", (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return // 새 탭으로 열기는 그대로 둔다
          e.preventDefault()
          show(a.dataset.tab)
        }),
      )
      // 보물창고 안의 /atlas 링크(첫 화면 안내 칸 등)도 새로 불러오지 않고 바꾼다.
      document.addEventListener("click", (e) => {
        const a = e.target instanceof Element ? e.target.closest("a[href]") : null
        if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        const url = new URL(a.href, location.href)
        if (url.origin !== location.origin || !(url.pathname === "/atlas" || url.pathname.startsWith("/atlas/"))) return
        e.preventDefault()
        if (url.pathname !== "/atlas/" && url.pathname !== "/atlas") {
          try { atlasWin().location.replace(`${APP_BASE}${url.pathname.slice("/atlas".length)}${url.search}${url.hash}`) } catch { /* 무시 */ }
        }
        show("atlas")
      })
      // 뒤로가기·앞으로가기
      window.addEventListener("popstate", () => {
        const id = location.pathname === "/atlas" || location.pathname.startsWith("/atlas/") ? "atlas" : "treasure"
        if (id !== active) show(id, { push: false })
      })

      // 처음 상태
      document.documentElement.dataset.siteTab = active
      links.forEach((a) => a.dataset.tab === active && a.setAttribute("aria-current", "page"))
      place(active, false)
      tuck(false)
      syncTheme()
      history.replaceState({ siteTab: active }, "", location.href)
    }
  }

  customElements.define("back-to-top", BackToTop)
  customElements.define("site-tabs", EMBEDDED ? EmbeddedTabs : SiteTabs)
})()
