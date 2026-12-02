var e=`export interface SuccessCheckmarkProps {\r
  /** Spoken text, e.g. "보냈어요". */\r
  readonly label: string;\r
  readonly size?: number;\r
}\r
\r
/**\r
 * Check mark that draws itself: the circle fills in, then the tick is drawn with a\r
 * stroke-dashoffset animation. Mount it when the action succeeds; reduced motion shows\r
 * the finished mark at once.\r
 */\r
export function SuccessCheckmark({ label, size = 56 }: SuccessCheckmarkProps) {\r
  return (\r
    <span role="img" aria-label={label} className="inline-grid">\r
      <style>\r
        {\r
          "@keyframes checkmark-circle { from { transform: scale(0.6); opacity: 0 } } @keyframes checkmark-tick { from { stroke-dashoffset: 24 } }"\r
        }\r
      </style>\r
      <svg viewBox="0 0 52 52" width={size} height={size} aria-hidden="true">\r
        <circle\r
          cx="26"\r
          cy="26"\r
          r="25"\r
          className="origin-center fill-emerald-500 [transform-box:fill-box] motion-safe:animate-[checkmark-circle_300ms_ease-out_both]"\r
        />\r
        <path\r
          d="M15 27l7 7 15-15"\r
          fill="none"\r
          stroke="white"\r
          strokeWidth="4"\r
          strokeLinecap="round"\r
          strokeLinejoin="round"\r
          strokeDasharray="24"\r
          className="motion-safe:animate-[checkmark-tick_350ms_ease-out_250ms_both]"\r
        />\r
      </svg>\r
    </span>\r
  );\r
}\r
`;export{e as default};