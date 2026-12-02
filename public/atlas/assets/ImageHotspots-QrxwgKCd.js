var e=`import {\r
  Fragment,\r
  useEffect,\r
  useId,\r
  useLayoutEffect,\r
  useRef,\r
  useState,\r
  type ReactNode,\r
} from "react";\r
\r
/** Space between a marker and its note, and between a note and the frame edge, in px. */\r
const GAP = 20;\r
const EDGE = 8;\r
\r
export interface Hotspot {\r
  readonly id: string;\r
  /** Name of the part, used as the marker's accessible name and the note's heading. */\r
  readonly label: string;\r
  readonly description: string;\r
  /** Marker position over the image, in percent of its width and height. */\r
  readonly x: number;\r
  readonly y: number;\r
}\r
\r
export interface ImageHotspotsProps {\r
  /** The picture: an <img>, <svg> or any element that fills the frame. */\r
  readonly image: ReactNode;\r
  readonly hotspots: readonly Hotspot[];\r
  /** Accessible name of the close button inside the note, e.g. "설명 닫기". */\r
  readonly closeLabel: string;\r
}\r
\r
/**\r
 * Picture with markers on the parts worth explaining. Pressing a marker opens a short note\r
 * beside it, on the side with more room; pressing another marker swaps the note, and pressing the same marker, the close\r
 * button or Escape closes it. Markers stay above the note so every one remains pressable.\r
 * Markers are plain buttons in reading order, so keyboard and screen reader users reach every\r
 * note without seeing the image.\r
 */\r
export function ImageHotspots({ image, hotspots, closeLabel }: ImageHotspotsProps) {\r
  const id = useId();\r
  const frameRef = useRef<HTMLDivElement>(null);\r
  const noteRef = useRef<HTMLElement>(null);\r
  const [openId, setOpenId] = useState<string | null>(null);\r
  const [notePosition, setNotePosition] = useState<{ left: number; top: number } | null>(null);\r
  const open = hotspots.find((hotspot) => hotspot.id === openId);\r
\r
  useEffect(() => {\r
    if (!openId) return;\r
    function onKeyDown(event: KeyboardEvent) {\r
      if (event.key !== "Escape") return;\r
      setOpenId(null);\r
      document.getElementById(\`\${id}-marker-\${openId}\`)?.focus();\r
    }\r
    document.addEventListener("keydown", onKeyDown);\r
    return () => document.removeEventListener("keydown", onKeyDown);\r
  }, [id, openId]);\r
\r
  // Place the note beside its marker, on the side with more room, vertically centred on the\r
  // marker and clamped inside the frame. Measured after render because the note's height\r
  // depends on its text.\r
  useLayoutEffect(() => {\r
    const frame = frameRef.current;\r
    const note = noteRef.current;\r
    if (!open || !frame || !note) return;\r
    const width = frame.clientWidth;\r
    const height = frame.clientHeight;\r
    const markerX = (open.x / 100) * width;\r
    const markerY = (open.y / 100) * height;\r
    const clamp = (value: number, max: number) => Math.max(EDGE, Math.min(value, max - EDGE));\r
    const left = open.x >= 50 ? markerX - GAP - note.offsetWidth : markerX + GAP;\r
    setNotePosition({\r
      left: clamp(left, width - note.offsetWidth),\r
      top: clamp(markerY - note.offsetHeight / 2, height - note.offsetHeight),\r
    });\r
  }, [open]);\r
\r
  return (\r
    <div ref={frameRef} className="relative overflow-hidden rounded-xl bg-slate-100">\r
      {image}\r
      {hotspots.map((hotspot) => {\r
        const isOpen = hotspot.id === openId;\r
        return (\r
          // The note follows its marker in the DOM, so Tab moves from a marker into its note.\r
          <Fragment key={hotspot.id}>\r
            <button\r
              id={\`\${id}-marker-\${hotspot.id}\`}\r
              type="button"\r
              aria-label={hotspot.label}\r
              aria-expanded={isOpen}\r
              aria-controls={isOpen ? \`\${id}-note\` : undefined}\r
              onClick={() => {\r
                setNotePosition(null);\r
                setOpenId(isOpen ? null : hotspot.id);\r
              }}\r
              style={{ left: \`\${hotspot.x}%\`, top: \`\${hotspot.y}%\` }}\r
              className="absolute z-20 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-slate-900/80 text-white shadow-md transition hover:bg-slate-900 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none aria-expanded:bg-blue-600"\r
            >\r
              <span\r
                aria-hidden="true"\r
                className={\`text-base leading-none transition-transform \${isOpen ? "rotate-45" : ""}\`}\r
              >\r
                +\r
              </span>\r
            </button>\r
            {isOpen && (\r
              <section\r
                ref={noteRef}\r
                id={\`\${id}-note\`}\r
                aria-labelledby={\`\${id}-note-title\`}\r
                style={notePosition ?? { left: 0, top: 0, visibility: "hidden" }}\r
                className="absolute z-10 w-44 rounded-lg bg-white p-2.5 shadow-lg ring-1 ring-slate-200"\r
              >\r
                <div className="flex items-start justify-between gap-2">\r
                  <h4 id={\`\${id}-note-title\`} className="text-sm font-semibold text-slate-900">\r
                    {hotspot.label}\r
                  </h4>\r
                  <button\r
                    type="button"\r
                    aria-label={closeLabel}\r
                    onClick={() => {\r
                      setOpenId(null);\r
                      document.getElementById(\`\${id}-marker-\${hotspot.id}\`)?.focus();\r
                    }}\r
                    className="-mt-1 -mr-1 grid size-6 place-items-center rounded text-slate-500 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
                  >\r
                    <span aria-hidden="true">×</span>\r
                  </button>\r
                </div>\r
                <p className="mt-0.5 text-xs leading-5 text-slate-600">{hotspot.description}</p>\r
              </section>\r
            )}\r
          </Fragment>\r
        );\r
      })}\r
    </div>\r
  );\r
}\r
`;export{e as default};