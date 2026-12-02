var e=`import { useRef } from "react";\r
\r
const FLY: Keyframe[] = [\r
  { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },\r
  { transform: "translate(18px, -18px) rotate(-10deg)", opacity: 0, offset: 0.45 },\r
  { transform: "translate(-12px, 12px)", opacity: 0, offset: 0.46 },\r
  { transform: "translate(0, 0)", opacity: 1 },\r
];\r
\r
export interface SendButtonProps {\r
  readonly label: string;\r
  readonly disabled?: boolean;\r
}\r
\r
/**\r
 * Submit button whose paper plane flies off up and to the right when the form is sent,\r
 * then a new one slides back in. Use it as the form's submit button; the animation is\r
 * only a cue (reduced motion skips it), and the sent message must appear in the list.\r
 */\r
export function SendButton({ label, disabled = false }: SendButtonProps) {\r
  const planeRef = useRef<SVGSVGElement>(null);\r
  return (\r
    <button\r
      type="submit"\r
      aria-label={label}\r
      disabled={disabled}\r
      onClick={() => {\r
        if (!disabled && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {\r
          planeRef.current?.animate?.(FLY, { duration: 600, easing: "ease-in-out" });\r
        }\r
      }}\r
      className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-blue-600 text-white disabled:bg-slate-300"\r
    >\r
      <svg ref={planeRef} viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">\r
        <path d="M3 11.5 20.5 4l-7.5 17.5-2.5-7.5L3 11.5Z" />\r
      </svg>\r
    </button>\r
  );\r
}\r
`;export{e as default};