var e=`import { useEffect, useState, type ReactNode } from "react";\r
\r
export interface Story {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly content: ReactNode;\r
}\r
\r
export interface StoriesProps {\r
  readonly label: string;\r
  readonly stories: readonly Story[];\r
  readonly onClose: () => void;\r
  /** How long each story stays, in ms. */\r
  readonly duration?: number;\r
  readonly prevLabel?: string;\r
  readonly nextLabel?: string;\r
  readonly pauseLabel?: string;\r
  readonly playLabel?: string;\r
  readonly closeLabel?: string;\r
}\r
\r
/**\r
 * Full-screen stories that advance on their own, with a progress bar per story. Tap the\r
 * left or right side to go back or forward; the pause button (and holding anywhere) stops\r
 * the timer. Auto-advance is off with reduced motion, and all controls are real buttons.\r
 */\r
export function Stories({\r
  label,\r
  stories,\r
  onClose,\r
  duration = 4000,\r
  prevLabel = "이전 스토리",\r
  nextLabel = "다음 스토리",\r
  pauseLabel = "일시 정지",\r
  playLabel = "재생",\r
  closeLabel = "닫기",\r
}: StoriesProps) {\r
  const [index, setIndex] = useState(0);\r
  const [paused, setPaused] = useState(false);\r
  const [holding, setHolding] = useState(false);\r
  const reduced =\r
    typeof window !== "undefined" &&\r
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
  const running = !paused && !holding && !reduced;\r
  const story = stories[index]!;\r
\r
  useEffect(() => {\r
    if (!running) return;\r
    const timer = window.setTimeout(() => {\r
      if (index === stories.length - 1) onClose();\r
      else setIndex(index + 1);\r
    }, duration);\r
    return () => window.clearTimeout(timer);\r
  }, [running, index, stories.length, duration, onClose]);\r
\r
  return (\r
    <section\r
      aria-label={label}\r
      aria-roledescription="스토리"\r
      className="relative size-full overflow-hidden bg-slate-900 text-white"\r
    >\r
      <div\r
        className="absolute inset-0"\r
        onPointerDown={() => setHolding(true)}\r
        onPointerUp={() => setHolding(false)}\r
        onPointerLeave={() => setHolding(false)}\r
      >\r
        {story.content}\r
      </div>\r
      <div className="absolute inset-x-2 top-2 flex gap-1">\r
        {stories.map((item, itemIndex) => (\r
          <span key={item.id} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30">\r
            <span\r
              key={itemIndex === index ? \`\${item.id}-\${index}\` : item.id}\r
              className="block h-full origin-left bg-white"\r
              style={{\r
                transform:\r
                  itemIndex < index ? "scaleX(1)" : itemIndex > index ? "scaleX(0)" : undefined,\r
                animation:\r
                  itemIndex === index && !reduced\r
                    ? \`story-progress \${duration}ms linear forwards\`\r
                    : undefined,\r
                animationPlayState: running ? "running" : "paused",\r
              }}\r
            />\r
          </span>\r
        ))}\r
      </div>\r
      <style>\r
        {"@keyframes story-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }"}\r
      </style>\r
      <p className="absolute top-5 left-3 text-xs font-semibold" aria-live="polite">\r
        {story.label}\r
      </p>\r
      <div className="absolute top-4 right-2 flex gap-1">\r
        <button\r
          type="button"\r
          aria-label={paused ? playLabel : pauseLabel}\r
          onClick={() => setPaused((value) => !value)}\r
          className="grid size-8 place-items-center rounded-full text-xs hover:bg-white/10"\r
        >\r
          <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>\r
        </button>\r
        <button\r
          type="button"\r
          aria-label={closeLabel}\r
          onClick={onClose}\r
          className="grid size-8 place-items-center rounded-full hover:bg-white/10"\r
        >\r
          <span aria-hidden="true">✕</span>\r
        </button>\r
      </div>\r
      <button\r
        type="button"\r
        aria-label={prevLabel}\r
        disabled={index === 0}\r
        onClick={() => setIndex(index - 1)}\r
        className="absolute top-14 bottom-0 left-0 w-1/3 focus-visible:bg-white/10 focus-visible:outline-none"\r
      />\r
      <button\r
        type="button"\r
        aria-label={nextLabel}\r
        onClick={() => (index === stories.length - 1 ? onClose() : setIndex(index + 1))}\r
        className="absolute top-14 right-0 bottom-0 w-1/3 focus-visible:bg-white/10 focus-visible:outline-none"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};