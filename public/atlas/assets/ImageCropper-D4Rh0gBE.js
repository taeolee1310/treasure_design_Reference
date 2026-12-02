var e=`import { useId, useRef, type KeyboardEvent, type PointerEvent } from "react";\r
\r
export interface Crop {\r
  /** Offset of the image from the frame centre, in px at frame size. */\r
  readonly x: number;\r
  readonly y: number;\r
  /** 1 fills the frame; larger zooms in. */\r
  readonly zoom: number;\r
}\r
\r
export interface ImageCropperProps {\r
  readonly src: string;\r
  readonly value: Crop;\r
  readonly onChange: (crop: Crop) => void;\r
  /** Frame size in px. */\r
  readonly size?: number;\r
  readonly maxZoom?: number;\r
  readonly frameLabel?: string;\r
  readonly zoomLabel?: string;\r
}\r
\r
const STEP = 8;\r
\r
/** Keeps the image covering the whole frame. */\r
function clamp(crop: Crop, size: number): Crop {\r
  const limit = (size * crop.zoom - size) / 2;\r
  return {\r
    zoom: crop.zoom,\r
    x: Math.max(-limit, Math.min(limit, crop.x)),\r
    y: Math.max(-limit, Math.min(limit, crop.y)),\r
  };\r
}\r
\r
/** Image transform for a crop, scaled for a preview of another size. */\r
export function cropStyle(crop: Crop, frameSize: number, previewSize = frameSize) {\r
  const ratio = previewSize / frameSize;\r
  return { transform: \`translate(\${crop.x * ratio}px, \${crop.y * ratio}px) scale(\${crop.zoom})\` };\r
}\r
\r
/**\r
 * Square frame with a round mask for fitting a profile photo. Drag the photo to move\r
 * it, use the slider to zoom. The frame is focusable and arrow keys move the photo,\r
 * so it works without a pointer. The photo always covers the frame.\r
 */\r
export function ImageCropper({\r
  src,\r
  value,\r
  onChange,\r
  size = 200,\r
  maxZoom = 3,\r
  frameLabel = "사진 위치. 화살표 키로 옮겨요",\r
  zoomLabel = "확대",\r
}: ImageCropperProps) {\r
  const id = useId();\r
  const dragRef = useRef<{ x: number; y: number; crop: Crop } | null>(null);\r
\r
  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {\r
    event.currentTarget.setPointerCapture(event.pointerId);\r
    dragRef.current = { x: event.clientX, y: event.clientY, crop: value };\r
  }\r
\r
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {\r
    const drag = dragRef.current;\r
    if (!drag) return;\r
    onChange(\r
      clamp(\r
        {\r
          ...drag.crop,\r
          x: drag.crop.x + event.clientX - drag.x,\r
          y: drag.crop.y + event.clientY - drag.y,\r
        },\r
        size,\r
      ),\r
    );\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    const moves: Record<string, [number, number]> = {\r
      ArrowLeft: [-STEP, 0],\r
      ArrowRight: [STEP, 0],\r
      ArrowUp: [0, -STEP],\r
      ArrowDown: [0, STEP],\r
    };\r
    const move = moves[event.key];\r
    if (!move) return;\r
    event.preventDefault();\r
    onChange(clamp({ ...value, x: value.x + move[0], y: value.y + move[1] }, size));\r
  }\r
\r
  return (\r
    <div className="space-y-3">\r
      <div\r
        role="group"\r
        tabIndex={0}\r
        aria-label={frameLabel}\r
        onPointerDown={handlePointerDown}\r
        onPointerMove={handlePointerMove}\r
        onPointerUp={() => {\r
          dragRef.current = null;\r
        }}\r
        onKeyDown={handleKeyDown}\r
        className="relative cursor-grab touch-none overflow-hidden rounded-xl bg-slate-200 select-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none active:cursor-grabbing"\r
        style={{ width: size, height: size }}\r
      >\r
        <img\r
          src={src}\r
          alt=""\r
          draggable={false}\r
          className="absolute inset-0 size-full object-cover"\r
          style={cropStyle(value, size)}\r
        />\r
        <span\r
          aria-hidden="true"\r
          className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_0_999px_rgba(15,23,42,0.55)]"\r
        />\r
      </div>\r
      <div className="flex items-center gap-3" style={{ width: size }}>\r
        <label htmlFor={id} className="shrink-0 text-xs text-slate-600">\r
          {zoomLabel}\r
        </label>\r
        <input\r
          id={id}\r
          type="range"\r
          min={1}\r
          max={maxZoom}\r
          step={0.1}\r
          value={value.zoom}\r
          onChange={(event) =>\r
            onChange(clamp({ ...value, zoom: Number(event.target.value) }, size))\r
          }\r
          className="w-full accent-blue-600"\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};