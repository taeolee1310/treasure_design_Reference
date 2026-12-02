var e=`import { useState } from "react";\r
import { SystemPermissionDialog } from "@/shared/ui/patterns/system-permission-dialog/SystemPermissionDialog";\r
\r
const RESULT = {\r
  allow: "모든 사진에 접근할 수 있어요",\r
  limited: "고른 사진만 쓸 수 있어요",\r
  deny: "사진 없이 후기를 쓸 수 있어요",\r
};\r
\r
export function SystemPermissionDialogDemo() {\r
  const [asking, setAsking] = useState(false);\r
  const [result, setResult] = useState<keyof typeof RESULT | null>(null);\r
\r
  return (\r
    <div className="relative grid h-72 w-72 content-start gap-3 overflow-hidden rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">후기 쓰기</h3>\r
      <span className="h-16 rounded-xl border border-dashed border-slate-300" />\r
      <button\r
        type="button"\r
        onClick={() => setAsking(true)}\r
        className="justify-self-start rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white"\r
      >\r
        사진 올리기\r
      </button>\r
      <p role="status" className="text-xs text-slate-600">\r
        {result ? RESULT[result] : ""}\r
      </p>\r
      {asking ? (\r
        <div className="absolute inset-0 grid place-items-center bg-slate-900/40">\r
          <SystemPermissionDialog\r
            title="‘동네가게’에서 사진에 접근하려고 합니다"\r
            message="후기에 사진을 붙이려면 필요해요"\r
            limitedLabel="사진 선택"\r
            allowLabel="모든 사진 허용"\r
            denyLabel="허용 안 함"\r
            onDecide={(decision) => {\r
              setAsking(false);\r
              setResult(decision);\r
            }}\r
          />\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};