var e=`export interface WishlistButtonProps {\r
  readonly saved: boolean;\r
  readonly onToggle: (saved: boolean) => void;\r
  /** Item name, so the button reads "린넨 셔츠 찜하기". */\r
  readonly itemName: string;\r
  readonly addLabel?: string;\r
  readonly removeLabel?: string;\r
}\r
\r
/**\r
 * Save-for-later toggle that sits on a product or post. Unlike a public like, it puts\r
 * the item in the person's own list, so pair it with a list count and a short message\r
 * that links there.\r
 */\r
export function WishlistButton({\r
  saved,\r
  onToggle,\r
  itemName,\r
  addLabel = "찜하기",\r
  removeLabel = "찜 해제",\r
}: WishlistButtonProps) {\r
  return (\r
    <button\r
      type="button"\r
      aria-pressed={saved}\r
      aria-label={\`\${itemName} \${saved ? removeLabel : addLabel}\`}\r
      onClick={() => onToggle(!saved)}\r
      className="grid size-9 place-items-center rounded-full bg-white/90 text-slate-700 shadow hover:bg-white aria-pressed:text-rose-600"\r
    >\r
      <svg\r
        viewBox="0 0 24 24"\r
        aria-hidden="true"\r
        className={\`size-5 \${saved ? "fill-current" : "fill-none stroke-current stroke-2"}\`}\r
      >\r
        <path d="M12 21s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.1-8 11-8 11Z" />\r
      </svg>\r
    </button>\r
  );\r
}\r
`;export{e as default};