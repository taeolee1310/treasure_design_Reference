var e=`import { useState } from "react";\r
\r
import {\r
  ToolApprovalCard,\r
  type ToolApprovalStatus,\r
} from "@/shared/ui/patterns/tool-approval/ToolApproval";\r
\r
export function ToolApprovalDemo() {\r
  const [status, setStatus] = useState<ToolApprovalStatus>("pending");\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-2">\r
      <ToolApprovalCard\r
        actionName="메일 보내기"\r
        target="팀 전체 (12명)"\r
        summary="주간 회의록 초안 발송"\r
        status={status}\r
        onApprove={() => setStatus("approved")}\r
        onReject={() => setStatus("rejected")}\r
        onReset={() => setStatus("pending")}\r
      />\r
      <p className="text-xs text-slate-500">\r
        {status === "pending"\r
          ? "승인하면 메일을 보내고 거절하면 멈춰요."\r
          : status === "approved"\r
            ? "메일 발송을 승인했어요."\r
            : "메일 발송을 거절했어요."}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};