var e=`import { useEffect, useId, useState, type ReactNode } from "react";\r
\r
export interface CarouselSlide {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly content: ReactNode;\r
}\r
\r
export interface CarouselProps {\r
  readonly label: string;\r
  readonly slides: readonly CarouselSlide[];\r
  /** Auto-advance interval in ms; leave undefined for manual only. */\r
  readonly interval?: number;\r
  readonly prevLabel?: string;\r
  readonly nextLabel?: string;\r
  readonly pauseLabel?: string;\r
  readonly playLabel?: string;\r
  readonly slideLabel?: (index: number, total: number) => string;\r
}\r
\r
/**\r
 * One slide at a time with previous/next buttons and dots (WAI-ARIA carousel). If it\r
 * rotates on its own, it stops while hovered or focused and has a visible pause button\r
 * (WCAG 2.2.2); rotation is off when reduced motion is requested. Only the current slide\r
 * is in the accessibility tree.\r
 */\r
export function Carousel({\r
  label,\r
  slides,\r
  interval,\r
  prevLabel = "이전 슬라이드",\r
  nextLabel = "다음 슬라이드",\r
  pauseLabel = "자동 넘김 멈추기",\r
  playLabel = "자동 넘김 시작",\r
  slideLabel = (index, total) => \`\${index + 1} / \${total}\`,\r
}: CarouselProps) {\r
  const id = useId();\r
  const [index, setIndex] = useState(0);\r
  const [playing, setPlaying] = useState(interval !== undefined);\r
  const [hovered, setHovered] = useState(false);\r
  const reduced =\r
    typeof window !== "undefined" &&\r
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
  const rotating = playing && !hovered && !reduced && interval !== undefined;\r
\r
  useEffect(() => {\r
    if (!rotating) return;\r
    const timer = window.setInterval(\r
      () => setIndex((current) => (current + 1) % slides.length),\r
      interval,\r
    );\r
    return () => window.clearInterval(timer);\r
  }, [rotating, interval, slides.length]);\r
\r
  const go = (next: number) => setIndex((next + slides.length) % slides.length);\r
  const buttonClass =\r
    "grid size-8 place-items-center rounded-full bg-white/90 text-slate-800 shadow hover:bg-white focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none";\r
\r
  return (\r
    <section\r
      aria-roledescription="carousel"\r
      aria-label={label}\r
      onPointerEnter={() => setHovered(true)}\r
      onPointerLeave={() => setHovered(false)}\r
      onFocus={() => setHovered(true)}\r
      onBlur={() => setHovered(false)}\r
      className="relative overflow-hidden rounded-xl"\r
    >\r
      <div id={id} aria-live={rotating ? "off" : "polite"}>\r
        {slides.map((slide, slideIndex) => (\r
          <div\r
            key={slide.id}\r
            role="group"\r
            aria-roledescription="slide"\r
            aria-label={\`\${slideLabel(slideIndex, slides.length)}, \${slide.label}\`}\r
            hidden={slideIndex !== index}\r
          >\r
            {slide.content}\r
          </div>\r
        ))}\r
      </div>\r
      <div className="absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between">\r
        <button\r
          type="button"\r
          aria-label={prevLabel}\r
          aria-controls={id}\r
          onClick={() => go(index - 1)}\r
          className={buttonClass}\r
        >\r
          <span aria-hidden="true">‹</span>\r
        </button>\r
        <button\r
          type="button"\r
          aria-label={nextLabel}\r
          aria-controls={id}\r
          onClick={() => go(index + 1)}\r
          className={buttonClass}\r
        >\r
          <span aria-hidden="true">›</span>\r
        </button>\r
      </div>\r
      <div className="absolute inset-x-0 bottom-2 flex items-center justify-center gap-1.5">\r
        {interval !== undefined ? (\r
          <button\r
            type="button"\r
            aria-label={playing ? pauseLabel : playLabel}\r
            onClick={() => setPlaying((value) => !value)}\r
            className="mr-1 grid size-6 place-items-center rounded-full bg-black/40 text-[10px] text-white"\r
          >\r
            <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>\r
          </button>\r
        ) : null}\r
        {slides.map((slide, slideIndex) => (\r
          <button\r
            key={slide.id}\r
            type="button"\r
            aria-label={slideLabel(slideIndex, slides.length)}\r
            aria-current={slideIndex === index ? "true" : undefined}\r
            onClick={() => go(slideIndex)}\r
            className="size-2 rounded-full bg-white/50 aria-[current=true]:w-5 aria-[current=true]:bg-white"\r
          />\r
        ))}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};