var e=`import { useState } from "react";\r
\r
import { Badge } from "@/shared/ui/patterns/badge/Badge";\r
\r
export function BadgeDemo() {\r
  const [count, setCount] = useState(3);\r
\r
  return (\r
    <div className="flex flex-col items-center gap-4">\r
      <button\r
        type="button"\r
        aria-label={count > 0 ? \`장바구니, 상품 \${count}개\` : "장바구니"}\r
        className="relative grid size-12 place-items-center rounded-full border border-slate-300 bg-white text-slate-700"\r
      >\r
        <svg\r
          viewBox="0 0 24 24"\r
          fill="none"\r
          stroke="currentColor"\r
          strokeWidth="1.8"\r
          aria-hidden="true"\r
          className="size-6"\r
        >\r
          <path d="M3 4h2l2.4 11h10.2L20 7H7" strokeLinejoin="round" />\r
          <circle cx="9.5" cy="19" r="1.3" />\r
          <circle cx="17" cy="19" r="1.3" />\r
        </svg>\r
        <Badge count={count} max={99} className="absolute -top-1 -right-1" />\r
      </button>\r
      <div className="flex items-center gap-2 text-sm">\r
        <button\r
          type="button"\r
          onClick={() => setCount((value) => Math.max(0, value - 1))}\r
          className="rounded-md border border-slate-300 px-2.5 py-1"\r
        >\r
          빼기\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => setCount((value) => value + 1)}\r
          className="rounded-md border border-slate-300 px-2.5 py-1"\r
        >\r
          담기\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => setCount(120)}\r
          className="rounded-md border border-slate-300 px-2.5 py-1"\r
        >\r
          120개\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};