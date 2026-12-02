var e=`import { useRef } from "react";\r
\r
export interface LikeButtonProps {\r
  readonly liked: boolean;\r
  readonly count: number;\r
  readonly onToggle: (liked: boolean) => void;\r
  readonly label?: string;\r
}\r
\r
const HEART = "M12 21s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.1-8 11-8 11Z";\r
\r
/**\r
 * Heart toggle with its count. The count changes the moment it is pressed (update the\r
 * server in the background and roll back on failure); pressed state is aria-pressed,\r
 * and the heart pops once when turned on.\r
 */\r
export function LikeButton({ liked, count, onToggle, label = "좋아요" }: LikeButtonProps) {\r
  const iconRef = useRef<SVGSVGElement>(null);\r
  return (\r
    <button\r
      type="button"\r
      aria-pressed={liked}\r
      onClick={() => {\r
        if (!liked && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {\r
          iconRef.current?.animate?.(\r
            [{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }],\r
            { duration: 300, easing: "ease-out" },\r
          );\r
        }\r
        onToggle(!liked);\r
      }}\r
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100 aria-pressed:text-rose-600"\r
    >\r
      <svg\r
        ref={iconRef}\r
        viewBox="0 0 24 24"\r
        aria-hidden="true"\r
        className={\`size-5 \${liked ? "fill-rose-600" : "fill-none stroke-current stroke-2"}\`}\r
      >\r
        <path d={HEART} />\r
      </svg>\r
      {label}\r
      <span className="tabular-nums">{count.toLocaleString("ko-KR")}</span>\r
    </button>\r
  );\r
}\r
`;export{e as default};