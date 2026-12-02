var e=`import { useState, type KeyboardEvent, type ReactNode } from "react";\r
\r
export interface OnboardingSlide {\r
  readonly title: string;\r
  readonly body: string;\r
  readonly art: ReactNode;\r
}\r
\r
export interface OnboardingCarouselProps {\r
  readonly slides: readonly OnboardingSlide[];\r
  readonly onFinish: () => void;\r
  readonly skipLabel?: string;\r
  readonly nextLabel?: string;\r
  readonly finishLabel?: string;\r
}\r
\r
/**\r
 * A few screens that introduce the service one idea at a time, moved with 다음, arrow\r
 * keys or the dots. 건너뛰기 is always there, and the last screen turns 다음 into the\r
 * start button. It never advances on its own.\r
 */\r
export function OnboardingCarousel({\r
  slides,\r
  onFinish,\r
  skipLabel = "건너뛰기",\r
  nextLabel = "다음",\r
  finishLabel = "시작하기",\r
}: OnboardingCarouselProps) {\r
  const [index, setIndex] = useState(0);\r
  const slide = slides[index];\r
  const last = index === slides.length - 1;\r
  if (!slide) return null;\r
\r
  function handleKey(event: KeyboardEvent) {\r
    if (event.key === "ArrowRight") setIndex((value) => Math.min(slides.length - 1, value + 1));\r
    if (event.key === "ArrowLeft") setIndex((value) => Math.max(0, value - 1));\r
  }\r
\r
  return (\r
    <section\r
      aria-roledescription="carousel"\r
      aria-label="서비스 소개"\r
      onKeyDown={handleKey}\r
      className="flex h-full flex-col rounded-2xl bg-white p-5"\r
    >\r
      <div className="flex justify-end">\r
        <button\r
          type="button"\r
          onClick={onFinish}\r
          className="rounded-md px-2 py-1 text-xs text-slate-500 hover:bg-slate-100"\r
        >\r
          {skipLabel}\r
        </button>\r
      </div>\r
      <div\r
        key={index}\r
        aria-roledescription="slide"\r
        aria-label={\`\${index + 1} / \${slides.length}\`}\r
        className="flex flex-1 flex-col items-center justify-center text-center"\r
      >\r
        <div aria-hidden="true" className="mb-4">\r
          {slide.art}\r
        </div>\r
        <h2 aria-live="polite" className="text-lg font-bold text-slate-900">\r
          {slide.title}\r
        </h2>\r
        <p className="mt-1 text-sm text-slate-600">{slide.body}</p>\r
      </div>\r
      <div className="mt-4 flex items-center justify-between">\r
        <div className="flex gap-1.5">\r
          {slides.map((item, dot) => (\r
            <button\r
              key={item.title}\r
              type="button"\r
              aria-label={\`\${dot + 1}번째 소개\`}\r
              aria-current={dot === index ? "step" : undefined}\r
              onClick={() => setIndex(dot)}\r
              className={\`h-2 rounded-full transition-all motion-reduce:transition-none \${dot === index ? "w-5 bg-slate-900" : "w-2 bg-slate-300"}\`}\r
            />\r
          ))}\r
        </div>\r
        <button\r
          type="button"\r
          onClick={() => (last ? onFinish() : setIndex(index + 1))}\r
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"\r
        >\r
          {last ? finishLabel : nextLabel}\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};