var e=`import { useState } from "react";\r
\r
import { PermissionDenied } from "@/shared/ui/patterns/permission-denied/PermissionDenied";\r
\r
export function PermissionDeniedDemo() {\r
  const [requested, setRequested] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-xs">\r
      <PermissionDenied\r
        title="이 문서를 볼 권한이 없어요"\r
        description="소유자 김하늘 님에게 권한을 요청할 수 있어요."\r
        account="sky@example.com 계정으로 로그인 중"\r
        requested={requested}\r
        onRequest={() => setRequested(true)}\r
        requestLabel="권한 요청"\r
        requestedLabel="요청함"\r
        requestedMessage="승인되면 메일로 알려 드려요."\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};