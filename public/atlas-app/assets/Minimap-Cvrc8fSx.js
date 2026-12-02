var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";\r
\r
export interface MinimapNode {\r
  readonly id: string;\r
  readonly label: string;\r
  /** Position and size on the canvas, in canvas px. */\r
  readonly x: number;\r
  readonly y: number;\r
  readonly width: number;\r
  readonly height: number;\r
}\r
\r
export interface MinimapLabels {\r
  readonly canvas: string;\r
  readonly minimap: string;\r
  /** Name of the draggable rectangle, including the arrow-key hint. */\r
  readonly viewport: string;\r
  readonly zoomIn: string;\r
  readonly zoomOut: string;\r
}\r
\r
export interface MinimapProps {\r
  readonly canvasSize: { readonly width: number; readonly height: number };\r
  readonly viewSize: { readonly width: number; readonly height: number };\r
  readonly nodes: readonly MinimapNode[];\r
  readonly edges: readonly (readonly [from: string, to: string])[];\r
  readonly initialZoom?: number;\r
  readonly labels: MinimapLabels;\r
  /** Width of the minimap in px; its height follows the canvas proportions. */\r
  readonly minimapWidth?: number;\r
}\r
\r
const ZOOM_STEP = 0.2;\r
const MIN_ZOOM = 0.4;\r
const MAX_ZOOM = 1.2;\r
const KEY_STEP = 40;\r
\r
/**\r
 * Large canvas seen through a window, with a minimap in the corner. The minimap shows the\r
 * whole canvas and a rectangle for the part in view: dragging it (or the canvas) pans,\r
 * zooming in shrinks it. The rectangle is focusable and moves with the arrow keys.\r
 */\r
export function Minimap({\r
  canvasSize,\r
  viewSize,\r
  nodes,\r
  edges,\r
  initialZoom = 0.6,\r
  labels,\r
  minimapWidth = 120,\r
}: MinimapProps) {\r
  const [zoom, setZoom] = useState(initialZoom);\r
  const [pan, setPan] = useState({ x: 0, y: 0 });\r
  const drag = useRef<{ x: number; y: number; from: "canvas" | "minimap" } | null>(null);\r
  const scale = minimapWidth / canvasSize.width;\r
  const visible = { width: viewSize.width / zoom, height: viewSize.height / zoom };\r
\r
  function clampPan(next: { x: number; y: number }, atZoom = zoom) {\r
    const maxX = Math.max(0, canvasSize.width - viewSize.width / atZoom);\r
    const maxY = Math.max(0, canvasSize.height - viewSize.height / atZoom);\r
    return {\r
      x: Math.min(maxX, Math.max(0, next.x)),\r
      y: Math.min(maxY, Math.max(0, next.y)),\r
    };\r
  }\r
\r
  function zoomBy(delta: number) {\r
    const next = Math.round(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom + delta)) * 10) / 10;\r
    // Keep the centre of the view where it is.\r
    const centre = { x: pan.x + visible.width / 2, y: pan.y + visible.height / 2 };\r
    setZoom(next);\r
    setPan(\r
      clampPan(\r
        {\r
          x: centre.x - viewSize.width / next / 2,\r
          y: centre.y - viewSize.height / next / 2,\r
        },\r
        next,\r
      ),\r
    );\r
  }\r
\r
  function startDrag(event: PointerEvent<HTMLElement>, from: "canvas" | "minimap") {\r
    event.stopPropagation();\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
    drag.current = { x: event.clientX, y: event.clientY, from };\r
  }\r
\r
  function moveDrag(event: PointerEvent<HTMLElement>) {\r
    const current = drag.current;\r
    if (!current) return;\r
    const dx = event.clientX - current.x;\r
    const dy = event.clientY - current.y;\r
    drag.current = { ...current, x: event.clientX, y: event.clientY };\r
    // Dragging the canvas moves it with the pointer; dragging the minimap moves the view.\r
    const factor = current.from === "canvas" ? -1 / zoom : 1 / scale;\r
    setPan((previous) => clampPan({ x: previous.x + dx * factor, y: previous.y + dy * factor }));\r
  }\r
\r
  function handleViewportKey(event: KeyboardEvent<HTMLButtonElement>) {\r
    const moves: Record<string, [number, number]> = {\r
      ArrowLeft: [-KEY_STEP, 0],\r
      ArrowRight: [KEY_STEP, 0],\r
      ArrowUp: [0, -KEY_STEP],\r
      ArrowDown: [0, KEY_STEP],\r
    };\r
    const move = moves[event.key];\r
    if (!move) return;\r
    event.preventDefault();\r
    setPan((previous) => clampPan({ x: previous.x + move[0], y: previous.y + move[1] }));\r
  }\r
\r
  const centreOf = (id: string) => {\r
    const node = nodes.find((candidate) => candidate.id === id);\r
    return node ? { x: node.x + node.width / 2, y: node.y + node.height / 2 } : { x: 0, y: 0 };\r
  };\r
  const endDrag = () => {\r
    drag.current = null;\r
  };\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label={labels.canvas}\r
      className="relative cursor-grab touch-none overflow-hidden rounded-xl border border-slate-200 bg-slate-50 select-none active:cursor-grabbing"\r
      style={{ width: viewSize.width, height: viewSize.height }}\r
      onPointerDown={(event) => startDrag(event, "canvas")}\r
      onPointerMove={moveDrag}\r
      onPointerUp={endDrag}\r
      onPointerCancel={endDrag}\r
    >\r
      <div\r
        data-testid="minimap-canvas"\r
        className="absolute top-0 left-0 origin-top-left"\r
        style={{\r
          width: canvasSize.width,\r
          height: canvasSize.height,\r
          transform: \`scale(\${zoom}) translate(\${-pan.x}px, \${-pan.y}px)\`,\r
        }}\r
      >\r
        <svg\r
          aria-hidden="true"\r
          className="absolute inset-0"\r
          width={canvasSize.width}\r
          height={canvasSize.height}\r
        >\r
          {edges.map(([from, to]) => {\r
            const a = centreOf(from);\r
            const b = centreOf(to);\r
            return (\r
              <line\r
                key={\`\${from}-\${to}\`}\r
                x1={a.x}\r
                y1={a.y}\r
                x2={b.x}\r
                y2={b.y}\r
                className="stroke-slate-300"\r
                strokeWidth={3}\r
              />\r
            );\r
          })}\r
        </svg>\r
        {nodes.map((node) => (\r
          <div\r
            key={node.id}\r
            className="absolute grid place-items-center rounded-lg border-2 border-slate-300 bg-white text-xl font-medium text-slate-800"\r
            style={{ left: node.x, top: node.y, width: node.width, height: node.height }}\r
          >\r
            {node.label}\r
          </div>\r
        ))}\r
      </div>\r
\r
      <div className="absolute top-2 right-2 flex flex-col overflow-hidden rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm">\r
        <button\r
          type="button"\r
          aria-label={labels.zoomIn}\r
          disabled={zoom >= MAX_ZOOM}\r
          onPointerDown={(event) => event.stopPropagation()}\r
          onClick={() => zoomBy(ZOOM_STEP)}\r
          className="size-7 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none focus-visible:ring-inset disabled:text-slate-300"\r
        >\r
          +\r
        </button>\r
        <button\r
          type="button"\r
          aria-label={labels.zoomOut}\r
          disabled={zoom <= MIN_ZOOM}\r
          onPointerDown={(event) => event.stopPropagation()}\r
          onClick={() => zoomBy(-ZOOM_STEP)}\r
          className="size-7 border-t border-slate-200 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none focus-visible:ring-inset disabled:text-slate-300"\r
        >\r
          −\r
        </button>\r
      </div>\r
\r
      <div\r
        role="group"\r
        aria-label={labels.minimap}\r
        className="absolute right-2 bottom-2 rounded-md border border-slate-300 bg-white/90 shadow-sm"\r
        style={{ width: minimapWidth, height: canvasSize.height * scale }}\r
        onPointerDown={(event) => event.stopPropagation()}\r
      >\r
        {nodes.map((node) => (\r
          <span\r
            key={node.id}\r
            className="absolute rounded-[2px] bg-slate-300"\r
            style={{\r
              left: node.x * scale,\r
              top: node.y * scale,\r
              width: node.width * scale,\r
              height: node.height * scale,\r
            }}\r
          />\r
        ))}\r
        <button\r
          type="button"\r
          aria-label={labels.viewport}\r
          onPointerDown={(event) => startDrag(event, "minimap")}\r
          onPointerMove={moveDrag}\r
          onPointerUp={endDrag}\r
          onPointerCancel={endDrag}\r
          onKeyDown={handleViewportKey}\r
          className="absolute block cursor-move border-2 border-blue-600 bg-blue-500/10 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none"\r
          style={{\r
            left: pan.x * scale,\r
            top: pan.y * scale,\r
            width: Math.min(visible.width, canvasSize.width) * scale,\r
            height: Math.min(visible.height, canvasSize.height) * scale,\r
          }}\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};