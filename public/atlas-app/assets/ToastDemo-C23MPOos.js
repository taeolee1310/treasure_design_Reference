var e=`import { useState } from "react";\r
\r
import { ToastProvider, useToast } from "@/shared/ui/patterns/toast/Toast";\r
\r
function WishlistButton() {\r
  const showToast = useToast();\r
  const [saved, setSaved] = useState(false);\r
\r
  function toggleSaved() {\r
    const nextSaved = !saved;\r
    setSaved(nextSaved);\r
    showToast(nextSaved ? "찜 목록에 저장했어요" : "찜 목록에서 뺐어요", {\r
      tone: nextSaved ? "success" : "neutral",\r
      action: nextSaved ? { label: "되돌리기", onAction: () => setSaved(false) } : undefined,\r
    });\r
  }\r
\r
  return (\r
    <button\r
      type="button"\r
      aria-pressed={saved}\r
      onClick={toggleSaved}\r
      className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 aria-pressed:border-rose-300 aria-pressed:bg-rose-50 aria-pressed:text-rose-700"\r
    >\r
      {saved ? "♥ 찜했어요" : "♡ 찜하기"}\r
    </button>\r
  );\r
}\r
\r
export function ToastDemo() {\r
  return (\r
    <ToastProvider>\r
      <WishlistButton />\r
    </ToastProvider>\r
  );\r
}\r
`;export{e as default};