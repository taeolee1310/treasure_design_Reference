var e=`export interface CompletionStampProps {\r
  readonly show: boolean;\r
  /** Word inside the stamp, e.g. "완료". */\r
  readonly text: string;\r
}\r
\r
/**\r
 * Ink-stamp mark pressed onto a finished card: it drops from slightly larger and\r
 * settles at a small tilt. Place it in a relative card; it is aria-hidden, so say the\r
 * finished state in text too. Reduced motion shows it without the drop.\r
 */\r
export function CompletionStamp({ show, text }: CompletionStampProps) {\r
  if (!show) return null;\r
  return (\r
    <span\r
      aria-hidden="true"\r
      className="pointer-events-none absolute top-3 right-3 grid size-16 -rotate-12 place-items-center rounded-full border-[3px] border-rose-600 text-sm font-black tracking-widest text-rose-600 opacity-90 transition duration-300 ease-[cubic-bezier(0.3,1.4,0.5,1)] motion-reduce:transition-none starting:scale-150 starting:opacity-0"\r
    >\r
      <span className="grid size-[52px] place-items-center rounded-full border border-rose-600">\r
        {text}\r
      </span>\r
    </span>\r
  );\r
}\r
`;export{e as default};