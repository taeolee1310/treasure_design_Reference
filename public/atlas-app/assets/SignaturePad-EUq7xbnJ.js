var e=`import { useEffect, useRef, useState, type PointerEvent } from "react";\r
\r
export interface SignaturePadProps {\r
  readonly label: string;\r
  /** Called with a PNG data URL after each stroke, or null when cleared. */\r
  readonly onChange: (dataUrl: string | null) => void;\r
  readonly clearLabel?: string;\r
  readonly hint?: string;\r
  readonly height?: number;\r
}\r
\r
/**\r
 * Canvas for signing with a finger, pen or mouse. Strokes follow the pointer with\r
 * pointer capture, so they do not break at the edges, and the canvas is sized for the\r
 * device pixel ratio so lines stay sharp. Offer a typed alternative next to it for\r
 * people who cannot draw.\r
 */\r
export function SignaturePad({\r
  label,\r
  onChange,\r
  clearLabel = "지우기",\r
  hint,\r
  height = 140,\r
}: SignaturePadProps) {\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const drawingRef = useRef(false);\r
  const [empty, setEmpty] = useState(true);\r
\r
  useEffect(() => {\r
    const canvas = canvasRef.current;\r
    const context = canvas?.getContext("2d");\r
    if (!canvas || !context) return;\r
    const ratio = window.devicePixelRatio || 1;\r
    canvas.width = canvas.offsetWidth * ratio;\r
    canvas.height = height * ratio;\r
    context.scale(ratio, ratio);\r
    context.lineWidth = 2.5;\r
    context.lineCap = "round";\r
    context.lineJoin = "round";\r
    context.strokeStyle = "#0f172a";\r
  }, [height]);\r
\r
  function point(event: PointerEvent<HTMLCanvasElement>) {\r
    const rect = event.currentTarget.getBoundingClientRect();\r
    return [event.clientX - rect.left, event.clientY - rect.top] as const;\r
  }\r
\r
  function start(event: PointerEvent<HTMLCanvasElement>) {\r
    const context = event.currentTarget.getContext("2d");\r
    if (!context) return;\r
    event.currentTarget.setPointerCapture(event.pointerId);\r
    drawingRef.current = true;\r
    context.beginPath();\r
    context.moveTo(...point(event));\r
  }\r
\r
  function move(event: PointerEvent<HTMLCanvasElement>) {\r
    if (!drawingRef.current) return;\r
    const context = event.currentTarget.getContext("2d");\r
    context?.lineTo(...point(event));\r
    context?.stroke();\r
  }\r
\r
  function end(event: PointerEvent<HTMLCanvasElement>) {\r
    if (!drawingRef.current) return;\r
    drawingRef.current = false;\r
    setEmpty(false);\r
    onChange(event.currentTarget.toDataURL("image/png"));\r
  }\r
\r
  function clear() {\r
    const canvas = canvasRef.current;\r
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);\r
    setEmpty(true);\r
    onChange(null);\r
  }\r
\r
  return (\r
    <div>\r
      <div className="flex items-baseline justify-between">\r
        <span className="text-sm font-medium text-slate-800">{label}</span>\r
        <button\r
          type="button"\r
          onClick={clear}\r
          disabled={empty}\r
          className="text-xs font-medium text-slate-600 underline underline-offset-2 disabled:no-underline disabled:opacity-40"\r
        >\r
          {clearLabel}\r
        </button>\r
      </div>\r
      <canvas\r
        ref={canvasRef}\r
        role="img"\r
        aria-label={empty ? \`\${label}, 비어 있음\` : \`\${label}, 서명함\`}\r
        onPointerDown={start}\r
        onPointerMove={move}\r
        onPointerUp={end}\r
        onPointerCancel={end}\r
        className="mt-1.5 block w-full touch-none rounded-xl border border-dashed border-slate-300 bg-white"\r
        style={{ height }}\r
      />\r
      {hint ? <p className="mt-1.5 text-xs text-slate-500">{hint}</p> : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};