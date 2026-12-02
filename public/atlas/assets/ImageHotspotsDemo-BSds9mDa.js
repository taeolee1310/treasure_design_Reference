var e=`import { ImageHotspots } from "@/shared/ui/patterns/image-hotspots/ImageHotspots";\r
\r
const HOTSPOTS = [\r
  {\r
    id: "dial",\r
    label: "다이얼",\r
    description: "돌려서 자동, 인물, 야경 같은 촬영 모드를 바꿔요.",\r
    x: 27.5,\r
    y: 22,\r
  },\r
  {\r
    id: "lens",\r
    label: "렌즈",\r
    description: "35mm 단렌즈, 조리개 f/2. 어두운 실내에서도 밝게 찍혀요.",\r
    x: 70,\r
    y: 57,\r
  },\r
] as const;\r
\r
function CameraPicture() {\r
  return (\r
    <svg viewBox="0 30 320 190" role="img" aria-label="정면에서 본 카메라" className="block w-full">\r
      <rect x="120" y="58" width="80" height="30" rx="6" className="fill-slate-700" />\r
      <rect x="70" y="62" width="36" height="20" rx="4" className="fill-slate-500" />\r
      {[76, 82, 88, 94, 100].map((ridge) => (\r
        <line key={ridge} x1={ridge} x2={ridge} y1="64" y2="80" className="stroke-slate-400" />\r
      ))}\r
      <rect x="220" y="66" width="24" height="16" rx="3" className="fill-slate-600" />\r
      <circle cx="232" cy="66" r="8" className="fill-slate-400" />\r
      <rect x="50" y="80" width="220" height="120" rx="16" className="fill-slate-800" />\r
      <rect x="50" y="80" width="34" height="120" rx="14" className="fill-slate-700" />\r
      <circle cx="160" cy="140" r="52" className="fill-slate-600" />\r
      <circle cx="160" cy="140" r="42" className="fill-slate-900" />\r
      <circle cx="160" cy="140" r="27" className="fill-sky-950" />\r
      <circle cx="150" cy="128" r="7" className="fill-white/30" />\r
    </svg>\r
  );\r
}\r
\r
export function ImageHotspotsDemo() {\r
  return (\r
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-base font-semibold text-slate-900">카메라 살펴보기</h3>\r
      <ImageHotspots image={<CameraPicture />} hotspots={HOTSPOTS} closeLabel="설명 닫기" />\r
    </section>\r
  );\r
}\r
`;export{e as default};