var e=`import { useState } from "react";\r
\r
import { FileUpload } from "@/shared/ui/patterns/file-upload/FileUpload";\r
\r
export function FileUploadDemo() {\r
  const [files, setFiles] = useState<readonly File[]>([]);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <FileUpload\r
        label="증빙 사진"\r
        accept="image/*"\r
        maxSizeMb={5}\r
        hint="이미지 파일, 5MB 이하"\r
        dropLabel="여기로 끌어다 놓거나"\r
        browseLabel="파일 고르기"\r
        rejectText={(file) => \`\${file.name}은(는) 이미지가 아니거나 5MB를 넘어요\`}\r
        files={files}\r
        onChange={setFiles}\r
      />\r
      <button\r
        type="button"\r
        onClick={() =>\r
          setFiles((current) => [\r
            ...current,\r
            new File([new Uint8Array(1_200_000)], "영수증.jpg", { type: "image/jpeg" }),\r
          ])\r
        }\r
        className="text-xs text-slate-500 underline underline-offset-2"\r
      >\r
        예시 사진 넣기\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};