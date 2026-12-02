var e=`import { useState, type ReactNode } from "react";\r
\r
export interface MarqueeProps {\r
  readonly label: string;\r
  readonly items: readonly ReactNode[];\r
  /** Seconds for one full loop. */\r
  readonly duration?: number;\r
  readonly pauseLabel?: string;\r
  readonly playLabel?: string;\r
}\r
\r
/**\r
 * Strip that scrolls sideways forever. The items are rendered twice and the track moves\r
 * by half its width, so the loop has no seam. It stops on hover and focus, has a pause\r
 * button (WCAG 2.2.2), and with reduced motion the items simply wrap.\r
 */\r
export function Marquee({\r
  label,\r
  items,\r
  duration = 20,\r
  pauseLabel = "멈추기",\r
  playLabel = "재생",\r
}: MarqueeProps) {\r
  const [paused, setPaused] = useState(false);\r
  const list = (hidden: boolean) => (\r
    <ul\r
      aria-hidden={hidden || undefined}\r
      className="flex shrink-0 gap-6 pr-6 motion-reduce:flex-wrap"\r
    >\r
      {items.map((item, index) => (\r
        <li key={index} className="shrink-0">\r
          {item}\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
\r
  return (\r
    <section aria-label={label} className="flex items-center gap-2">\r
      <div className="group min-w-0 flex-1 overflow-hidden">\r
        <style>{"@keyframes marquee-scroll { to { transform: translateX(-50%) } }"}</style>\r
        <div\r
          className="flex w-max group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none"\r
          style={{\r
            animation: \`marquee-scroll \${duration}s linear infinite\`,\r
            animationPlayState: paused ? "paused" : undefined,\r
          }}\r
        >\r
          {list(false)}\r
          <span className="contents motion-reduce:hidden">{list(true)}</span>\r
        </div>\r
      </div>\r
      <button\r
        type="button"\r
        aria-pressed={paused}\r
        onClick={() => setPaused((value) => !value)}\r
        className="shrink-0 rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-700 motion-reduce:hidden"\r
      >\r
        {paused ? playLabel : pauseLabel}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};