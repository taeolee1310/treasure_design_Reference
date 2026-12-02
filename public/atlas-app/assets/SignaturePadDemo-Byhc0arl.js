var e=`import { useState } from "react";\r
\r
import { SignaturePad } from "@/shared/ui/patterns/signature-pad/SignaturePad";\r
\r
export function SignaturePadDemo() {\r
  const [signature, setSignature] = useState<string | null>(null);\r
  const [typed, setTyped] = useState("");\r
  const [useTyped, setUseTyped] = useState(false);\r
  const [saved, setSaved] = useState(false);\r
  const ready = useTyped ? typed.trim().length > 0 : signature !== null;\r
\r
  if (saved) {\r
    return (\r
      <div className="w-full max-w-xs space-y-2 text-center">\r
        <p role="status" className="text-sm font-semibold text-slate-900">\r
          서명을 저장했어요\r
        </p>\r
        {useTyped ? (\r
          <p className="font-serif text-2xl text-slate-900 italic">{typed}</p>\r
        ) : (\r
          <img\r
            src={signature ?? ""}\r
            alt="저장한 서명"\r
            className="mx-auto h-20 rounded-lg border border-slate-200"\r
          />\r
        )}\r
        <button\r
          type="button"\r
          onClick={() => setSaved(false)}\r
          className="text-xs text-slate-500 underline"\r
        >\r
          다시 서명\r
        </button>\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      {useTyped ? (\r
        <label className="block text-sm font-medium text-slate-800">\r
          이름 입력\r
          <input\r
            value={typed}\r
            onChange={(event) => setTyped(event.target.value)}\r
            className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3 py-2 font-serif text-lg italic"\r
          />\r
        </label>\r
      ) : (\r
        <SignaturePad\r
          label="서명"\r
          clearLabel="지우기"\r
          hint="칸 안에 서명해 주세요"\r
          onChange={setSignature}\r
        />\r
      )}\r
      <div className="flex items-center justify-between">\r
        <button\r
          type="button"\r
          onClick={() => setUseTyped((value) => !value)}\r
          className="text-xs text-slate-500 underline"\r
        >\r
          {useTyped ? "직접 그리기" : "이름으로 대신하기"}\r
        </button>\r
        <button\r
          type="button"\r
          disabled={!ready}\r
          onClick={() => setSaved(true)}\r
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:bg-slate-200 disabled:text-slate-500"\r
        >\r
          서명 완료\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};