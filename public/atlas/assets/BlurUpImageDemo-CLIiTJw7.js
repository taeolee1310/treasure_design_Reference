var e=`import { useEffect, useState } from "react";\r
\r
import { BlurUpImage } from "@/shared/ui/patterns/blur-up-image/BlurUpImage";\r
\r
// Stand-ins for a photo and its ~20 px preview; in a real app the server sends both.\r
export const PHOTO = \`data:image/svg+xml,\${encodeURIComponent(\r
  \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#fde68a"/></linearGradient></defs><rect width="320" height="200" fill="url(#s)"/><circle cx="240" cy="70" r="22" fill="#fff7ed"/><path d="M0 120 70 70l50 35 60-55 70 60 70-30v50H0Z" fill="#475569"/><path d="M0 135h320v65H0Z" fill="#0e7490"/><path d="M20 150h60M120 165h80M230 152h60" stroke="#a5f3fc" stroke-width="3" stroke-linecap="round"/></svg>\`,\r
)}\`;\r
export const PREVIEW = \`data:image/svg+xml,\${encodeURIComponent(\r
  \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3" shape-rendering="crispEdges"><rect width="4" height="1" fill="#a5d8f0"/><rect y="1" width="4" height="1" fill="#8a94a0"/><rect x="3" y="1" width="1" height="1" fill="#c9c6a8"/><rect y="2" width="4" height="1" fill="#2a8094"/></svg>\`,\r
)}\`;\r
const NETWORK_DELAY_MS = 1500;\r
\r
export function BlurUpImageDemo() {\r
  const [attempt, setAttempt] = useState(0);\r
  const [src, setSrc] = useState<string>();\r
\r
  useEffect(() => {\r
    // Simulate a slow network: the full image arrives after a delay.\r
    const timer = window.setTimeout(() => setSrc(PHOTO), NETWORK_DELAY_MS);\r
    return () => window.clearTimeout(timer);\r
  }, [attempt]);\r
\r
  return (\r
    <figure className="w-full max-w-xs space-y-2">\r
      <BlurUpImage\r
        key={attempt}\r
        src={src}\r
        placeholderSrc={PREVIEW}\r
        alt="해 질 무렵 산 아래로 펼쳐진 동해 바다"\r
        width={320}\r
        height={200}\r
        className="rounded-xl"\r
      />\r
      <figcaption className="flex items-center justify-between text-sm text-slate-700">\r
        동해 바다\r
        <button\r
          type="button"\r
          onClick={() => {\r
            setSrc(undefined);\r
            setAttempt((value) => value + 1);\r
          }}\r
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"\r
        >\r
          다시 불러오기\r
        </button>\r
      </figcaption>\r
    </figure>\r
  );\r
}\r
`;export{e as default};