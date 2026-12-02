var e=`import { Carousel } from "@/shared/ui/patterns/carousel/Carousel";\r
\r
const SLIDES = [\r
  {\r
    id: "sale",\r
    label: "겨울 세일",\r
    text: "겨울 세일 최대 40%",\r
    tone: "from-sky-400 to-indigo-500",\r
  },\r
  {\r
    id: "new",\r
    label: "새로 나온 상품",\r
    text: "이번 주 새로 나온 상품",\r
    tone: "from-amber-400 to-rose-500",\r
  },\r
  {\r
    id: "free",\r
    label: "무료 배송",\r
    text: "3만원 이상 무료 배송",\r
    tone: "from-emerald-400 to-teal-500",\r
  },\r
] as const;\r
\r
export function CarouselDemo() {\r
  return (\r
    <div className="w-full max-w-sm">\r
      <Carousel\r
        label="이벤트 배너"\r
        interval={3000}\r
        prevLabel="이전 배너"\r
        nextLabel="다음 배너"\r
        pauseLabel="자동 넘김 멈추기"\r
        playLabel="자동 넘김 시작"\r
        slideLabel={(index, total) => \`\${index + 1} / \${total}\`}\r
        slides={SLIDES.map((slide) => ({\r
          id: slide.id,\r
          label: slide.label,\r
          content: (\r
            <div\r
              className={\`grid aspect-[16/9] place-items-center bg-gradient-to-br \${slide.tone} px-10 text-center text-lg font-bold text-white\`}\r
            >\r
              {slide.text}\r
            </div>\r
          ),\r
        }))}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};