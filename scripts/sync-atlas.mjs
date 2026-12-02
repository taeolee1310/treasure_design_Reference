// UI 용어 사전(UI Pattern Atlas)을 /atlas-app/용으로 빌드한 결과를 public/atlas-app로 옮기고, 바깥 틀(site-chrome.js)을 넣는다.
// 사용: node scripts/sync-atlas.mjs <원본 폴더>   (원본 폴더에서 먼저 --base=/atlas-app/ --outDir dist-atlas로 빌드)
// UI 용어 사전은 보물창고 문서 안의 iframe에서 열린다. 사용자에게 보이는 주소는 /atlas/...이다(public/site-chrome.js 참고).
import { cp, readFile, rm, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const source = process.argv[2]
if (!source) {
  console.error("원본 폴더를 넘겨 주세요. 예: node scripts/sync-atlas.mjs C:/Users/user/Desktop/ui-pattern-atlas")
  process.exit(1)
}
const site = fileURLToPath(new URL("..", import.meta.url))
const dist = join(source, "dist-atlas")
const out = join(site, "public", "atlas-app")

await rm(join(site, "public", "atlas"), { recursive: true, force: true }) // 예전 위치(/atlas/에 직접 두던 때)
await rm(out, { recursive: true, force: true })
await cp(dist, out, { recursive: true })
await rm(join(out, "_redirects"), { force: true }) // Cloudflare Pages용 규칙. Vercel은 vercel.json을 쓴다.
await cp(join(source, "LICENSE"), join(out, "LICENSE.txt"))

// 바깥 틀을 넣는다. iframe 안에서는 맨 위 자리(56px)와 맨 위로 버튼만 그리고, 노치는 바깥 문서가 그린다.
// 노치가 보이는 동안 UI 용어 사전의 고정 바(목차 바, 모바일 헤더)가 노치 아래에 붙도록 top에 --site-notch-space를 더한다.
const NOTCH_CSS = [
  ".catalog-navigation{top:var(--site-notch-space,0px)}",
  "@media (width < 40rem){",
  ".site-header{top:calc(var(--visible-header-height) - var(--mobile-header-height) + var(--site-notch-space,0px))}",
  ".catalog-navigation{top:calc(var(--visible-header-height) + var(--site-notch-space,0px))}",
  "}",
].join("")
const HEAD = `<style>${NOTCH_CSS}</style><script src="/site-chrome.js"></script>`
for (const file of ["index.html", "en/index.html"]) {
  const path = join(out, file)
  let html = await readFile(path, "utf8")
  if (!html.includes("</head>") || !/<body[^>]*>/.test(html)) throw new Error(`${file}: head/body를 찾지 못했어요`)
  html = html.replace("</head>", `${HEAD}</head>`).replace(/<body[^>]*>/, (m) => `${m}<site-tabs active="atlas"></site-tabs>`)
  await writeFile(path, html)
}
console.log("public/atlas-app 갱신 완료")
