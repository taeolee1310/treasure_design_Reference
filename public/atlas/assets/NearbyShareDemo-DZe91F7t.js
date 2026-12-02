var e=`import { useEffect, useState } from "react";\r
import {\r
  NearbyShare,\r
  type NearbyDevice,\r
  type NearbyStatus,\r
} from "@/shared/ui/patterns/nearby-share/NearbyShare";\r
\r
const FOUND: readonly NearbyDevice[] = [\r
  { id: "tablet", name: "하늘의 태블릿", kind: "tablet" },\r
  { id: "phone", name: "도윤의 휴대폰", kind: "phone" },\r
  { id: "laptop", name: "회의실 노트북", kind: "laptop" },\r
];\r
\r
const LABELS = {\r
  searching: "주변 기기를 찾는 중",\r
  waiting: "수락을 기다리는 중",\r
  sent: "보냈어요",\r
  declined: "상대가 거절했어요",\r
};\r
\r
export function NearbyShareDemo() {\r
  const [count, setCount] = useState(0);\r
  const [target, setTarget] = useState<string | null>(null);\r
  const [status, setStatus] = useState<NearbyStatus>("idle");\r
\r
  useEffect(() => {\r
    if (count >= FOUND.length) return;\r
    const timer = window.setTimeout(() => setCount((value) => value + 1), 700);\r
    return () => window.clearTimeout(timer);\r
  }, [count]);\r
\r
  function pick(id: string) {\r
    setTarget(id);\r
    setStatus("waiting");\r
    window.setTimeout(() => setStatus(id === "laptop" ? "declined" : "sent"), 1200);\r
  }\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">사진 3장 보내기</h3>\r
      <NearbyShare\r
        title="근처 공유"\r
        devices={FOUND.slice(0, count)}\r
        searching={count < FOUND.length}\r
        target={target}\r
        status={status}\r
        onPick={pick}\r
        labels={LABELS}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};