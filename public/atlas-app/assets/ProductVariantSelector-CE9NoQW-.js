var e=`import { useId, useState } from "react";\r
\r
export interface VariantColor {\r
  readonly id: string;\r
  readonly label: string;\r
  /** Tailwind background class of the swatch, e.g. "bg-white". */\r
  readonly swatch: string;\r
}\r
\r
export interface VariantLabels {\r
  readonly color: string;\r
  readonly size: string;\r
  readonly soldOut: string;\r
  readonly buy: string;\r
  readonly chooseSize: string;\r
  /** Notice when a colour change frees the size, e.g. (color, size) => \`\${color} \${size}은 품절…\`. */\r
  readonly sizeCleared: (color: string, size: string) => string;\r
}\r
\r
export interface ProductVariantSelectorProps {\r
  readonly colors: readonly VariantColor[];\r
  readonly sizes: readonly string[];\r
  readonly isAvailable: (colorId: string, size: string) => boolean;\r
  readonly initialColorId: string;\r
  readonly labels: VariantLabels;\r
  readonly onBuy?: (variant: { colorId: string; size: string }) => void;\r
}\r
\r
/**\r
 * Colour and size pickers that respect the stock of each combination. Sizes sold out in the\r
 * chosen colour are disabled and marked in text. When a new colour makes the chosen size\r
 * unavailable, the size is released (never silently swapped) and a notice says why; the buy\r
 * button waits until a size is chosen again.\r
 */\r
export function ProductVariantSelector({\r
  colors,\r
  sizes,\r
  isAvailable,\r
  initialColorId,\r
  labels,\r
  onBuy,\r
}: ProductVariantSelectorProps) {\r
  const id = useId();\r
  const [colorId, setColorId] = useState(initialColorId);\r
  const [size, setSize] = useState<string | null>(null);\r
  const [notice, setNotice] = useState("");\r
  const color = colors.find((candidate) => candidate.id === colorId)!;\r
\r
  function chooseColor(next: VariantColor) {\r
    setColorId(next.id);\r
    if (size && !isAvailable(next.id, size)) {\r
      setNotice(labels.sizeCleared(next.label, size));\r
      setSize(null);\r
    } else {\r
      setNotice("");\r
    }\r
  }\r
\r
  return (\r
    <div className="space-y-3 text-sm">\r
      <fieldset>\r
        <legend className="mb-1.5 text-xs text-slate-500">\r
          {labels.color} · <span className="font-medium text-slate-900">{color.label}</span>\r
        </legend>\r
        <div className="flex gap-2">\r
          {colors.map((option) => (\r
            <label\r
              key={option.id}\r
              className="cursor-pointer rounded-full p-0.5 ring-2 ring-transparent has-checked:ring-slate-900 has-focus-visible:ring-blue-600"\r
            >\r
              <input\r
                type="radio"\r
                name={\`\${id}-color\`}\r
                checked={option.id === colorId}\r
                onChange={() => chooseColor(option)}\r
                className="sr-only"\r
              />\r
              <span className="sr-only">{option.label}</span>\r
              <span\r
                aria-hidden="true"\r
                className={\`block size-6 rounded-full border border-slate-300 \${option.swatch}\`}\r
              />\r
            </label>\r
          ))}\r
        </div>\r
      </fieldset>\r
\r
      <fieldset>\r
        <legend className="mb-1.5 text-xs text-slate-500">{labels.size}</legend>\r
        <div className="grid grid-cols-4 gap-1.5">\r
          {sizes.map((option) => {\r
            const available = isAvailable(colorId, option);\r
            return (\r
              <label\r
                key={option}\r
                className={\`relative flex h-9 flex-col items-center justify-center rounded-lg border text-sm tabular-nums \${available ? "cursor-pointer border-slate-300 has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600" : "cursor-not-allowed border-slate-100 text-slate-300"}\`}\r
              >\r
                <input\r
                  type="radio"\r
                  name={\`\${id}-size\`}\r
                  disabled={!available}\r
                  checked={option === size}\r
                  onChange={() => {\r
                    setSize(option);\r
                    setNotice("");\r
                  }}\r
                  className="sr-only"\r
                />\r
                <span className={available ? "" : "line-through"}>{option}</span>\r
                {!available && <span className="text-[10px] leading-3">{labels.soldOut}</span>}\r
              </label>\r
            );\r
          })}\r
        </div>\r
      </fieldset>\r
\r
      <p role="status" className="min-h-4 text-xs text-amber-700">\r
        {notice}\r
      </p>\r
\r
      <button\r
        type="button"\r
        disabled={!size}\r
        onClick={() => size && onBuy?.({ colorId, size })}\r
        className="w-full rounded-lg bg-slate-900 py-2.5 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"\r
      >\r
        {size ? labels.buy : labels.chooseSize}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};