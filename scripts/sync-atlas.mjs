// UI 용어 사전(UI Pattern Atlas)을 /atlas/용으로 빌드한 결과를 public/atlas로 옮기고, 맨 위 탭과 맨 위로 버튼을 넣는다.
// 사용: node scripts/sync-atlas.mjs <원본 폴더>   (원본 폴더에서 먼저 --base=/atlas/ --outDir dist-atlas로 빌드)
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
const out = join(site, "public", "atlas")

await rm(out, { recursive: true, force: true })
await cp(dist, out, { recursive: true })
await rm(join(out, "_redirects"), { force: true }) // Cloudflare Pages용 규칙. Vercel은 vercel.json을 쓴다.
await cp(join(source, "LICENSE"), join(out, "LICENSE.txt"))

// 맨 위 탭과 맨 위로 버튼(public/site-chrome.js)을 보물창고와 똑같이 넣는다.
const HEAD = '<style>site-tabs{display:block;min-height:49px}</style><script src="/site-chrome.js"></script>'
for (const file of ["index.html", "en/index.html"]) {
  const path = join(out, file)
  let html = await readFile(path, "utf8")
  if (!html.includes("</head>") || !/<body[^>]*>/.test(html)) throw new Error(`${file}: head/body를 찾지 못했어요`)
  html = html.replace("</head>", `${HEAD}</head>`).replace(/<body[^>]*>/, (m) => `${m}<site-tabs active="atlas"></site-tabs>`)
  await writeFile(path, html)
}
console.log("public/atlas 갱신 완료")
