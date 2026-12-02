var e=`import { useEffect, useRef, useState } from "react";\r
\r
import { Skeleton, SkeletonRegion } from "@/shared/ui/patterns/skeleton/Skeleton";\r
\r
const FAKE_LATENCY_MS = 1500;\r
\r
function ProfileSkeleton() {\r
  return (\r
    <div className="flex items-center gap-3">\r
      <Skeleton className="size-12 rounded-full" />\r
      <div className="flex-1 space-y-2">\r
        <Skeleton className="h-3.5 w-28" />\r
        <Skeleton className="h-3 w-44" />\r
      </div>\r
    </div>\r
  );\r
}\r
\r
export function SkeletonDemo() {\r
  const [loading, setLoading] = useState(true);\r
  const timerRef = useRef<number | undefined>(undefined);\r
\r
  function load() {\r
    setLoading(true);\r
    window.clearTimeout(timerRef.current);\r
    timerRef.current = window.setTimeout(() => setLoading(false), FAKE_LATENCY_MS);\r
  }\r
\r
  useEffect(() => {\r
    // Simulate the first request when the demo mounts.\r
    timerRef.current = window.setTimeout(() => setLoading(false), FAKE_LATENCY_MS);\r
    return () => window.clearTimeout(timerRef.current);\r
  }, []);\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-3">\r
      <div className="rounded-xl border border-slate-200 bg-white p-4">\r
        <SkeletonRegion\r
          loading={loading}\r
          fallback={<ProfileSkeleton />}\r
          loadingLabel="프로필을 불러오는 중이에요"\r
        >\r
          <div className="flex items-center gap-3">\r
            <div\r
              aria-hidden="true"\r
              className="grid size-12 place-items-center rounded-full bg-amber-100 text-lg font-semibold text-amber-800"\r
            >\r
              김\r
            </div>\r
            <div>\r
              <p className="text-sm font-semibold text-slate-900">김하늘</p>\r
              <p className="text-xs text-slate-500">프로덕트 디자이너 · 서울</p>\r
            </div>\r
          </div>\r
        </SkeletonRegion>\r
      </div>\r
      <button\r
        type="button"\r
        onClick={load}\r
        disabled={loading}\r
        className="w-full rounded-lg border border-slate-300 bg-white py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"\r
      >\r
        다시 불러오기\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};