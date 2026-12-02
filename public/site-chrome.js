/**
 * 보물창고(/)와 UI 용어 사전(/atlas/)이 같이 쓰는 바깥 틀.
 * - <site-tabs>: 맨 위 탭. 왼쪽 "보물창고", 오른쪽 "UI 용어 사전".
 * - 맨 위로 버튼: 페이지를 절반 넘게 내리면 오른쪽 아래에 나타난다. <site-tabs>가 붙을 때 한 번만 만든다.
 * 두 앱의 CSS가 섞이지 않게 Shadow DOM을 쓰고, 어느 쪽에서 보든 크기·간격·위치가 같다.
 *
 * 쓰는 법: <head>에 <script src="/site-chrome.js"></script>, <body> 맨 앞에 <site-tabs active="treasure|atlas"></site-tabs>
 * 다크 모드: <html data-theme>가 있으면 그것(UI 용어 사전의 테마 전환), 없으면 OS 설정을 따른다.
 */
;(() => {
  if (customElements.get("site-tabs")) return

  const TABS = [
    { id: "treasure", label: "보물창고", href: "/" },
    { id: "atlas", label: "UI 용어 사전", href: "/atlas/" },
  ]

  // 두 요소가 같이 쓰는 색. 탭과 버튼이 같은 값을 공유한다.
  const palette = `
    :host { --ink: #1b1a17; --muted: #7a766d; --line: rgba(27, 26, 23, 0.1); --line-strong: rgba(27, 26, 23, 0.2);
      --surface: #fffdf9; --accent: #d9480f; --hover: rgba(27, 26, 23, 0.04); --shadow: 0 8px 24px -8px rgba(27, 26, 23, 0.25);
      font-family: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif; }
    :host([dark]) { --ink: #f3f0e8; --muted: #928e84; --line: rgba(243, 240, 232, 0.12); --line-strong: rgba(243, 240, 232, 0.22);
      --surface: #1b1a18; --accent: #ff8a4c; --hover: rgba(243, 240, 232, 0.06); --shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.6); }
  `

  const tabsCss = `
    :host { display: block; position: relative; z-index: 40; }
    nav { display: grid; grid-template-columns: 1fr 1fr; height: 48px; border-bottom: 1px solid var(--line); }
    a { position: relative; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 600; letter-spacing: -0.01em;
      color: var(--muted); text-decoration: none; transition: color 150ms ease, background-color 150ms ease; -webkit-tap-highlight-color: transparent; }
    a + a { border-left: 1px solid var(--line); }
    a[aria-current="page"] { color: var(--ink); }
    a[aria-current="page"]::after { content: ""; position: absolute; left: 50%; bottom: -1px; width: 56px; height: 2px; margin-left: -28px; border-radius: 2px; background: var(--accent); }
    a:focus-visible { outline: 2px solid var(--accent); outline-offset: -4px; border-radius: 6px; }
    @media (hover: hover) and (pointer: fine) { a:not([aria-current="page"]):hover { color: var(--ink); background: var(--hover); } }
    @media (prefers-reduced-motion: reduce) { a { transition: none; } }
  `

  // 크기·위치는 UI 용어 사전의 원래 버튼과 같다: 48px 원형, 오른쪽 아래 16px(640px 이상 24px), 안전 영역만큼 더 띄운다.
  const topCss = `
    :host { position: fixed; z-index: 30; right: calc(16px + env(safe-area-inset-right)); bottom: calc(16px + env(safe-area-inset-bottom)); }
    @media (min-width: 640px) { :host { right: calc(24px + env(safe-area-inset-right)); bottom: calc(24px + env(safe-area-inset-bottom)); } }
    button { display: grid; place-items: center; width: 48px; height: 48px; padding: 0; border-radius: 50%; border: 1px solid var(--line-strong);
      background: var(--surface); color: var(--ink); box-shadow: var(--shadow); cursor: pointer; -webkit-tap-highlight-color: transparent;
      opacity: 0; visibility: hidden; transform: translateY(8px) scale(0.96);
      transition: opacity 200ms cubic-bezier(0.23, 1, 0.32, 1), transform 200ms cubic-bezier(0.23, 1, 0.32, 1), visibility 0s linear 200ms, background-color 150ms ease; }
    :host([shown]) button { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
    :host([shown]) button:active { transform: scale(0.94); transition-duration: 120ms; }
    button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    @media (hover: hover) and (pointer: fine) { button:hover { background: color-mix(in srgb, var(--ink) 6%, var(--surface)); } }
    @media (prefers-reduced-motion: reduce) { button, :host([shown]) button, :host([shown]) button:active { transform: none; } }
    svg { width: 20px; height: 20px; }
  `

  const darkQuery = matchMedia("(prefers-color-scheme: dark)")
  const reduceQuery = matchMedia("(prefers-reduced-motion: reduce)")
  const isDark = () => {
    const theme = document.documentElement.dataset.theme
    return theme ? theme === "dark" : darkQuery.matches
  }
  /** 색 테마를 따라가게 한다. */
  const followTheme = (el) => {
    const sync = () => el.toggleAttribute("dark", isDark())
    sync()
    darkQuery.addEventListener("change", sync)
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
  }

  /** 페이지를 절반 넘게 내렸는지. 두 화면 높이도 안 되는 짧은 페이지에서는 나타나지 않는다. */
  const pastHalf = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    return max >= window.innerHeight && window.scrollY / max >= 0.5
  }

  class BackToTop extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode: "open" })
      root.innerHTML =
        `<style>${palette}${topCss}</style>` +
        `<button type="button" aria-label="맨 위로" title="맨 위로"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">` +
        `<path d="M9.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1-1.4 1.4L11 7.4V16a1 1 0 1 1-2 0V7.4l-3.3 3.3a1 1 0 0 1-1.4-1.4l5-5Z"/></svg></button>`
      followTheme(this)

      let frame = 0
      const update = () => {
        frame = 0
        this.toggleAttribute("shown", pastHalf())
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

  class SiteTabs extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return
      const root = this.attachShadow({ mode: "open" })
      const active = this.getAttribute("active")
      root.innerHTML =
        `<style>${palette}${tabsCss}</style><nav aria-label="사이트 구역">` +
        TABS.map((t) => `<a href="${t.href}"${t.id === active ? ' aria-current="page"' : ""}>${t.label}</a>`).join("") +
        `</nav>`
      followTheme(this)
      if (!document.querySelector("back-to-top")) document.body.append(document.createElement("back-to-top"))
    }
  }

  customElements.define("back-to-top", BackToTop)
  customElements.define("site-tabs", SiteTabs)
})()
