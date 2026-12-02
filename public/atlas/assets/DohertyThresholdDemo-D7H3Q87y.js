var e=`import { useEffect, useRef, useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function SlackExample() {\r
  const [fast, setFast] = useState(true);\r
  const [state, setState] = useState<"idle" | "waiting" | "sent">("idle");\r
  const timerRef = useRef<number | null>(null);\r
\r
  function clearPendingTimer() {\r
    if (timerRef.current !== null) {\r
      window.clearTimeout(timerRef.current);\r
      timerRef.current = null;\r
    }\r
  }\r
\r
  useEffect(() => {\r
    return () => {\r
      clearPendingTimer();\r
    };\r
  }, []);\r
\r
  function selectMode(nextFast: boolean) {\r
    clearPendingTimer();\r
    setFast(nextFast);\r
    setState("idle");\r
  }\r
\r
  function send() {\r
    clearPendingTimer();\r
    if (fast) {\r
      setState("sent");\r
      return;\r
    }\r
    setState("waiting");\r
    timerRef.current = window.setTimeout(() => {\r
      timerRef.current = null;\r
      setState("sent");\r
    }, 900);\r
  }\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">슬랙</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!fast}\r
              onClick={() => selectMode(false)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                !fast ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              응답 대기 (0.9초)\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={fast}\r
              onClick={() => selectMode(true)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                fast ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              즉시 반영 (0.1초)\r
            </button>\r
          </div>\r
          <div className="min-h-10 rounded-lg bg-white px-2.5 py-2 text-xs">\r
            {state === "idle" ? (\r
              <span className="text-slate-400">전송 버튼을 눌러 반응 차이를 느껴 보세요</span>\r
            ) : state === "waiting" ? (\r
              <span className="text-amber-700">서버 응답 기다리는 중…</span>\r
            ) : (\r
              <span className="font-medium text-slate-900">\r
                민수: 내일 10시 회의 괜찮아요!{" "}\r
                <span className="text-[10px] text-emerald-700">전송됨</span>\r
              </span>\r
            )}\r
          </div>\r
          <button\r
            type="button"\r
            onClick={send}\r
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"\r
          >\r
            메시지 보내기\r
          </button>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {state === "waiting"\r
          ? "0.4초를 넘기면 잠시 멈칫하며 대화 흐름이 끊겨요"\r
          : state === "sent" && fast\r
            ? "0.4초 안에 즉시 화면에 나타나 몰입이 이어져요"\r
            : state === "sent"\r
              ? "서버 응답이 끝난 뒤에야 메시지가 나타났어요"\r
              : "같은 메시지 전송도 0.4초 안팎의 반응 속도에 따라 체감이 달라요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function DohertyThresholdDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="doherty-threshold"\r
      serviceLabel="슬랙 예시"\r
      serviceDemo={<SlackExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "0.4초 초과 대기",\r
            note: "응답 전까지 화면이 멈춰 있어 다시 눌러야 할지 망설여져요",\r
            content: (\r
              <DiffMark label="체감 지연 발생">\r
                <p className="text-sm font-bold">저장 요청 중…</p>\r
                <p className="mt-1 text-xs text-slate-500">응답 시간 1.2초 · 화면 정지</p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "0.4초 이내 즉시 반응",\r
            note: "즉시 반영하거나 진행 표시를 바로 띄워 몰입을 유지해요",\r
            content: (\r
              <DiffMark label="임계 시간 내 피드백">\r
                <p className="text-sm font-bold text-emerald-800">저장됨</p>\r
                <p className="mt-1 text-xs text-slate-600">반응 시간 0.1초 · 백그라운드 동기화</p>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};