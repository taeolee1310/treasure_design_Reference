var e=`import { useRef, useState, type ReactNode } from "react";\r
\r
export interface DoubleTapProps {\r
  readonly children: ReactNode;\r
  readonly liked: boolean;\r
  readonly onLike: () => void;\r
  /** Image description. */\r
  readonly label: string;\r
}\r
\r
/**\r
 * Picture that likes itself on a double tap, with a short heart burst. It only adds a\r
 * like (a second double tap does not undo it); a visible like button next to it does the\r
 * same and can undo, so the gesture is a shortcut, not the only way.\r
 */\r
export function DoubleTap({ children, liked, onLike, label }: DoubleTapProps) {\r
  const [burst, setBurst] = useState(0);\r
  const lastRef = useRef(0);\r
\r
  function like() {\r
    if (!liked) onLike();\r
    setBurst((value) => value + 1);\r
  }\r
\r
  return (\r
    <div\r
      role="img"\r
      aria-label={label}\r
      onPointerUp={() => {\r
        const now = Date.now();\r
        if (now - lastRef.current < 300) like();\r
        lastRef.current = now;\r
      }}\r
      onDoubleClick={(event) => event.preventDefault()}\r
      className="relative touch-manipulation overflow-hidden select-none"\r
    >\r
      {children}\r
      {burst > 0 ? (\r
        <span\r
          key={burst}\r
          aria-hidden="true"\r
          className="pointer-events-none absolute inset-0 grid place-items-center"\r
        >\r
          <svg\r
            viewBox="0 0 24 24"\r
            className="size-20 animate-[double-tap-heart_700ms_ease-out_forwards] fill-white drop-shadow motion-reduce:animate-none"\r
          >\r
            <path d="M12 21s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.1-8 11-8 11Z" />\r
          </svg>\r
        </span>\r
      ) : null}\r
      <style>\r
        {\r
          "@keyframes double-tap-heart { 0% { opacity: 0; transform: scale(.4) } 20% { opacity: 1; transform: scale(1.1) } 70% { opacity: 1; transform: scale(1) } 100% { opacity: 0; transform: scale(1) } }"\r
        }\r
      </style>\r
    </div>\r
  );\r
}\r
`;export{e as default};