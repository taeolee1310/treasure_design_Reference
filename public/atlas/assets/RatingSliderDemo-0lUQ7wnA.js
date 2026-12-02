var e=`import { useState } from "react";\r
import { RatingSlider } from "@/shared/ui/patterns/rating-slider/RatingSlider";\r
\r
export function RatingSliderDemo() {\r
  const [value, setValue] = useState(5);\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-5">\r
      <RatingSlider\r
        label="오늘 수업 만족도"\r
        value={value}\r
        onChange={setValue}\r
        min={0}\r
        max={10}\r
        lowLabel="아쉬웠어요"\r
        highLabel="최고였어요"\r
        format={(score) => \`\${score}점\`}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};