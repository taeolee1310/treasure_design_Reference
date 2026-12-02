var e=`import { useState } from "react";\r
\r
export interface ResponseFeedbackProps {\r
  readonly text: string;\r
  readonly onRate: (rating: "good" | "bad" | null) => void;\r
  readonly onRegenerate: () => void;\r
  readonly labels?: {\r
    readonly copy: string;\r
    readonly copied: string;\r
    readonly good: string;\r
    readonly bad: string;\r
    readonly regenerate: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  copy: "복사",\r
  copied: "복사했어요",\r
  good: "좋은 답변",\r
  bad: "아쉬운 답변",\r
  regenerate: "다시 생성",\r
};\r
\r
function Icon({ d, filled = false }: { readonly d: string; readonly filled?: boolean }) {\r
  return (\r
    <svg\r
      viewBox="0 0 24 24"\r
      aria-hidden="true"\r
      className={\`size-4 stroke-current stroke-2 \${filled ? "fill-current" : "fill-none"}\`}\r
    >\r
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />\r
    </svg>\r
  );\r
}\r
\r
/**\r
 * Icon row under an answer: copy, good, bad and regenerate. Good and bad are\r
 * mutually exclusive toggles that can be undone; every icon button has a name and a\r
 * tooltip-like title.\r
 */\r
export function ResponseFeedback({\r
  text,\r
  onRate,\r
  onRegenerate,\r
  labels = DEFAULT_LABELS,\r
}: ResponseFeedbackProps) {\r
  const [rating, setRating] = useState<"good" | "bad" | null>(null);\r
  const [copied, setCopied] = useState(false);\r
  const button =\r
    "grid size-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 aria-pressed:text-slate-900";\r
\r
  function rate(next: "good" | "bad") {\r
    const value = rating === next ? null : next;\r
    setRating(value);\r
    onRate(value);\r
  }\r
\r
  return (\r
    <div role="group" aria-label="답변 도구" className="flex items-center gap-0.5">\r
      <button\r
        type="button"\r
        aria-label={copied ? labels.copied : labels.copy}\r
        title={labels.copy}\r
        onClick={async () => {\r
          try {\r
            await navigator.clipboard.writeText(text);\r
            setCopied(true);\r
            window.setTimeout(() => setCopied(false), 1500);\r
          } catch {\r
            setCopied(false);\r
          }\r
        }}\r
        className={button}\r
      >\r
        <Icon d={copied ? "M5 12l5 5 9-10" : "M9 9h10v10H9zM5 15V5h10"} />\r
      </button>\r
      <button\r
        type="button"\r
        aria-pressed={rating === "good"}\r
        aria-label={labels.good}\r
        title={labels.good}\r
        onClick={() => rate("good")}\r
        className={button}\r
      >\r
        <Icon\r
          d="M7 11v9H4v-9h3Zm0 0 4-8c1.5 0 2.5 1 2.5 2.5V9h5a2 2 0 0 1 2 2.3l-1.2 6.5A2.5 2.5 0 0 1 16.8 20H7"\r
          filled={rating === "good"}\r
        />\r
      </button>\r
      <button\r
        type="button"\r
        aria-pressed={rating === "bad"}\r
        aria-label={labels.bad}\r
        title={labels.bad}\r
        onClick={() => rate("bad")}\r
        className={\`\${button} rotate-180\`}\r
      >\r
        <Icon\r
          d="M7 11v9H4v-9h3Zm0 0 4-8c1.5 0 2.5 1 2.5 2.5V9h5a2 2 0 0 1 2 2.3l-1.2 6.5A2.5 2.5 0 0 1 16.8 20H7"\r
          filled={rating === "bad"}\r
        />\r
      </button>\r
      <button\r
        type="button"\r
        aria-label={labels.regenerate}\r
        title={labels.regenerate}\r
        onClick={onRegenerate}\r
        className={button}\r
      >\r
        <Icon d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" />\r
      </button>\r
      <span role="status" className="sr-only">\r
        {copied ? labels.copied : ""}\r
      </span>\r
    </div>\r
  );\r
}\r
`;export{e as default};