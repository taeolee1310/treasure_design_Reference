var e=`import { useState, type KeyboardEvent, type PointerEvent } from "react";\r
\r
export interface Candle {\r
  readonly label: string;\r
  readonly open: number;\r
  readonly high: number;\r
  readonly low: number;\r
  readonly close: number;\r
}\r
\r
export interface CandlestickChartLabels {\r
  readonly title: string;\r
  readonly keyboardHint: string;\r
  readonly rise: string;\r
  readonly fall: string;\r
  readonly open: string;\r
  readonly high: string;\r
  readonly low: string;\r
  readonly close: string;\r
  readonly table: string;\r
}\r
\r
export interface CandlestickChartProps {\r
  readonly candles: readonly Candle[];\r
  /** "kr": rising red, falling blue (Korean markets). "global": rising green, falling red. */\r
  readonly colors?: "kr" | "global";\r
  readonly format?: (value: number) => string;\r
  readonly labels: CandlestickChartLabels;\r
}\r
\r
const W = 320;\r
const H = 150;\r
const PAD = { top: 8, right: 8, bottom: 18, left: 40 };\r
const COLORS = {\r
  kr: { rise: "fill-red-500 stroke-red-500", fall: "fill-blue-600 stroke-blue-600" },\r
  global: { rise: "fill-emerald-600 stroke-emerald-600", fall: "fill-red-500 stroke-red-500" },\r
};\r
\r
/**\r
 * Daily price chart where each candle shows open and close as a body and the day's high and\r
 * low as a wick. Days that close above their open are drawn hollow and the rest filled, so the\r
 * body reads without colour; the readout spells out all four prices and the change from the\r
 * previous close. Pointer or ←/→ picks\r
 * a day.\r
 */\r
export function CandlestickChart({\r
  candles,\r
  colors = "kr",\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  labels,\r
}: CandlestickChartProps) {\r
  const [active, setActive] = useState<number | null>(null);\r
  const max = Math.max(...candles.map((candle) => candle.high));\r
  const min = Math.min(...candles.map((candle) => candle.low));\r
  const step = (W - PAD.left - PAD.right) / candles.length;\r
  const x = (index: number) => PAD.left + step * (index + 0.5);\r
  const y = (value: number) => PAD.top + ((max - value) / (max - min)) * (H - PAD.top - PAD.bottom);\r
  const palette = COLORS[colors];\r
  const shown = active === null ? null : candles[active];\r
  const previous = active === null || active === 0 ? null : (candles[active - 1] ?? null);\r
\r
  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {\r
    const box = event.currentTarget.getBoundingClientRect();\r
    const px = ((event.clientX - box.left) / box.width) * W;\r
    setActive(Math.min(candles.length - 1, Math.max(0, Math.floor((px - PAD.left) / step))));\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;\r
    event.preventDefault();\r
    const delta = event.key === "ArrowRight" ? 1 : -1;\r
    setActive((current) =>\r
      Math.min(\r
        candles.length - 1,\r
        Math.max(0, (current ?? (delta > 0 ? -1 : candles.length)) + delta),\r
      ),\r
    );\r
  }\r
\r
  function change(candle: Candle, before: Candle | null) {\r
    const base = before?.close ?? candle.open;\r
    const rate = ((candle.close - base) / base) * 100;\r
    const sign = rate > 0 ? "+" : "";\r
    return \`\${rate >= 0 ? labels.rise : labels.fall} \${sign}\${rate.toFixed(1)}%\`;\r
  }\r
\r
  return (\r
    <figure className="text-sm">\r
      <figcaption className="font-semibold text-slate-900">{labels.title}</figcaption>\r
      <div\r
        tabIndex={0}\r
        role="group"\r
        aria-label={\`\${labels.title}, \${labels.keyboardHint}\`}\r
        onKeyDown={handleKeyDown}\r
        onBlur={() => setActive(null)}\r
        className="mt-2 rounded focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
      >\r
        <svg\r
          viewBox={\`0 0 \${W} \${H}\`}\r
          aria-hidden="true"\r
          className="w-full touch-none"\r
          onPointerMove={handlePointerMove}\r
          onPointerLeave={() => setActive(null)}\r
        >\r
          {[max, (max + min) / 2, min].map((value) => (\r
            <g key={value}>\r
              <line\r
                x1={PAD.left}\r
                x2={W - PAD.right}\r
                y1={y(value)}\r
                y2={y(value)}\r
                className="stroke-slate-200"\r
              />\r
              <text\r
                x={PAD.left - 4}\r
                y={y(value)}\r
                textAnchor="end"\r
                dominantBaseline="middle"\r
                className="fill-slate-500 text-[9px]"\r
              >\r
                {format(Math.round(value))}\r
              </text>\r
            </g>\r
          ))}\r
          {active !== null ? (\r
            <rect\r
              x={PAD.left + step * active}\r
              y={PAD.top}\r
              width={step}\r
              height={H - PAD.top - PAD.bottom}\r
              className="fill-slate-100"\r
            />\r
          ) : null}\r
          {candles.map((candle, index) => {\r
            const rising = candle.close >= candle.open;\r
            const top = y(Math.max(candle.open, candle.close));\r
            const bottom = y(Math.min(candle.open, candle.close));\r
            const bodyWidth = step * 0.56;\r
            return (\r
              <g key={candle.label} className={rising ? palette.rise : palette.fall}>\r
                <line x1={x(index)} x2={x(index)} y1={y(candle.high)} y2={y(candle.low)} />\r
                <rect\r
                  x={x(index) - bodyWidth / 2}\r
                  y={top}\r
                  width={bodyWidth}\r
                  height={Math.max(bottom - top, 1)}\r
                  strokeWidth={1.2}\r
                  className={rising ? "fill-white" : ""}\r
                />\r
                {index % 2 === 0 ? (\r
                  <text\r
                    x={x(index)}\r
                    y={H - 5}\r
                    textAnchor="middle"\r
                    className="fill-slate-500 stroke-none text-[9px]"\r
                  >\r
                    {candle.label}\r
                  </text>\r
                ) : null}\r
              </g>\r
            );\r
          })}\r
        </svg>\r
      </div>\r
      <p aria-live="polite" className="mt-1 min-h-8 text-xs text-slate-700 tabular-nums">\r
        {shown\r
          ? \`\${shown.label} · \${change(shown, previous)} · \${labels.open} \${format(shown.open)} \${labels.high} \${format(shown.high)} \${labels.low} \${format(shown.low)} \${labels.close} \${format(shown.close)}\`\r
          : ""}\r
      </p>\r
      <details className="text-xs">\r
        <summary className="cursor-pointer text-slate-600">{labels.table}</summary>\r
        <table className="mt-1 w-full text-right tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="text-left font-normal" />\r
              <th scope="col" className="font-normal">\r
                {labels.open}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {labels.high}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {labels.low}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {labels.close}\r
              </th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {candles.map((candle) => (\r
              <tr key={candle.label}>\r
                <th scope="row" className="text-left font-normal text-slate-600">\r
                  {candle.label}\r
                </th>\r
                <td>{format(candle.open)}</td>\r
                <td>{format(candle.high)}</td>\r
                <td>{format(candle.low)}</td>\r
                <td>{format(candle.close)}</td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};