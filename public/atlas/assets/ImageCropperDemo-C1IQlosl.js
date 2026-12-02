var e=`import { useState } from "react";\r
\r
import {\r
  cropStyle,\r
  ImageCropper,\r
  type Crop,\r
} from "@/shared/ui/patterns/image-cropper/ImageCropper";\r
\r
// A stand-in photo; in a real app this is the file the user just chose.\r
export const PHOTO = \`data:image/svg+xml,\${encodeURIComponent(\r
  \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fde68a"/><circle cx="160" cy="40" r="18" fill="#fff7ed"/><path d="M0 150 60 110l40 25 50-40 50 35v70H0Z" fill="#86efac"/><circle cx="100" cy="88" r="26" fill="#78350f"/><circle cx="100" cy="92" r="20" fill="#fcd9b6"/><path d="M62 170c4-30 20-44 38-44s34 14 38 44Z" fill="#2563eb"/></svg>\`,\r
)}\`;\r
const FRAME = 200;\r
\r
export function ImageCropperDemo() {\r
  const [crop, setCrop] = useState<Crop>({ x: 0, y: 0, zoom: 1.4 });\r
\r
  return (\r
    <div className="flex items-start gap-5">\r
      <ImageCropper\r
        src={PHOTO}\r
        value={crop}\r
        onChange={setCrop}\r
        size={FRAME}\r
        frameLabel="사진 위치. 화살표 키로 옮겨요"\r
        zoomLabel="확대"\r
      />\r
      <div className="space-y-2 text-center">\r
        <p className="text-xs text-slate-500">미리 보기</p>\r
        {[64, 32].map((size) => (\r
          <div\r
            key={size}\r
            className="relative mx-auto overflow-hidden rounded-full bg-slate-200"\r
            style={{ width: size, height: size }}\r
          >\r
            <img\r
              src={PHOTO}\r
              alt=""\r
              className="absolute inset-0 size-full object-cover"\r
              style={cropStyle(crop, FRAME, size)}\r
            />\r
          </div>\r
        ))}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};