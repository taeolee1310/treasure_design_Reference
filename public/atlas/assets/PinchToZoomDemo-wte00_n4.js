var e=`import { PinchToZoom } from "@/shared/ui/patterns/pinch-to-zoom/PinchToZoom";\r
\r
export function PinchToZoomDemo() {\r
  return (\r
    <section className="w-full max-w-sm">\r
      <h2 className="mb-2 text-sm font-semibold text-slate-900">매장 위치</h2>\r
      <PinchToZoom\r
        label="매장 위치 지도"\r
        zoomInLabel="확대"\r
        zoomOutLabel="축소"\r
        resetLabel="원래 크기"\r
      >\r
        <div className="relative h-56 bg-emerald-50">\r
          <span className="absolute inset-x-0 top-1/3 h-3 bg-white" />\r
          <span className="absolute inset-y-0 left-1/2 w-3 bg-white" />\r
          <span className="absolute top-[18%] left-[12%] h-12 w-20 rounded bg-emerald-200" />\r
          <span className="absolute right-[10%] bottom-[12%] h-16 w-24 rounded bg-sky-200" />\r
          <span className="absolute top-[42%] left-[56%] flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-xs font-semibold text-white">\r
            본점\r
          </span>\r
        </div>\r
      </PinchToZoom>\r
      <p className="mt-2 text-xs text-slate-600">두 손가락 벌리기, Ctrl + 휠, 두 번 클릭</p>\r
    </section>\r
  );\r
}\r
`;export{e as default};