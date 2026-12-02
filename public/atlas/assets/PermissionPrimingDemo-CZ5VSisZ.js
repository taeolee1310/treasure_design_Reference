var e=`import { useState } from "react";\r
import { PermissionPriming } from "@/shared/ui/patterns/permission-priming/PermissionPriming";\r
\r
function BellIcon() {\r
  return (\r
    <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2">\r
      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2ZM10 20a2 2 0 0 0 4 0" />\r
    </svg>\r
  );\r
}\r
\r
export function PermissionPrimingDemo() {\r
  const [result, setResult] = useState<"ask" | "allow" | "later">("ask");\r
  return (\r
    <div className="w-64 rounded-3xl border border-slate-200 bg-slate-50 p-3">\r
      <p className="mb-2 text-center text-xs text-slate-600">주문 완료</p>\r
      {result === "ask" ? (\r
        <PermissionPriming\r
          icon={<BellIcon />}\r
          title="배송 알림을 받아 보세요"\r
          reasons={["출발과 도착을 바로 알려 드려요", "광고는 보내지 않아요"]}\r
          allowLabel="알림 켜기"\r
          laterLabel="나중에"\r
          onAllow={() => setResult("allow")}\r
          onLater={() => setResult("later")}\r
        />\r
      ) : (\r
        <div role="status" className="grid gap-3 rounded-2xl bg-white p-5 text-center">\r
          <p className="text-sm text-slate-800">\r
            {result === "allow"\r
              ? "시스템 알림 요청으로 이어져요"\r
              : "내 정보에서 언제든 켤 수 있어요"}\r
          </p>\r
          <button\r
            type="button"\r
            onClick={() => setResult("ask")}\r
            className="justify-self-center rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
          >\r
            다시 보기\r
          </button>\r
        </div>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};