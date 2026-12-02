var e=`export interface LowStockIndicatorProps {\r
  /** Real stock count. */\r
  readonly stock: number;\r
  /** At or below this, the count is shown. */\r
  readonly lowAt?: number;\r
  readonly labels?: {\r
    readonly soldOut: string;\r
    readonly inStock: string;\r
    readonly left: (count: number) => string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  soldOut: "품절",\r
  inStock: "재고 있음",\r
  left: (count: number) => \`남은 수량 \${count}개\`,\r
};\r
\r
/**\r
 * Stock status from real inventory: in stock, a count once it runs low, or sold out.\r
 * It states the number plainly without alarm wording, and it uses text and an icon\r
 * shape, not only color.\r
 */\r
export function LowStockIndicator({\r
  stock,\r
  lowAt = 5,\r
  labels = DEFAULT_LABELS,\r
}: LowStockIndicatorProps) {\r
  const state = stock <= 0 ? "out" : stock <= lowAt ? "low" : "ok";\r
  const tone =\r
    state === "out" ? "text-slate-500" : state === "low" ? "text-amber-700" : "text-emerald-700";\r
  return (\r
    <p\r
      aria-live="polite"\r
      className={\`inline-flex items-center gap-1.5 text-sm font-medium \${tone}\`}\r
    >\r
      <span\r
        aria-hidden="true"\r
        className={\`size-2 \${state === "out" ? "rounded-sm bg-slate-400" : state === "low" ? "rotate-45 bg-amber-500" : "rounded-full bg-emerald-500"}\`}\r
      />\r
      {state === "out" ? labels.soldOut : state === "low" ? labels.left(stock) : labels.inStock}\r
    </p>\r
  );\r
}\r
`;export{e as default};