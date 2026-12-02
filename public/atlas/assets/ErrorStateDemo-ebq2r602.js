var e=`import { useEffect, useRef, useState } from "react";\r
\r
import { ErrorState } from "@/shared/ui/patterns/error-state/ErrorState";\r
\r
export const PRODUCT_ERROR = {\r
  title: "상품을 불러오지 못했어요",\r
  description: "잠시 후 다시 시도해 주세요.",\r
  retry: "다시 시도",\r
  retrying: "불러오는 중…",\r
  resultTitle: "상품 목록",\r
  products: ["무선 이어폰", "니트 가디건"],\r
} as const;\r
\r
export function ErrorStateDemo() {\r
  const [state, setState] = useState<"error" | "retrying" | "loaded">("error");\r
  const demoRef = useRef<HTMLDivElement>(null);\r
  const headingRef = useRef<HTMLHeadingElement>(null);\r
  const restoreFocus = useRef(false);\r
\r
  useEffect(() => {\r
    if (state !== "retrying") return;\r
    const timer = window.setTimeout(() => {\r
      restoreFocus.current = demoRef.current?.contains(document.activeElement) ?? false;\r
      setState("loaded");\r
    }, 700);\r
    return () => window.clearTimeout(timer);\r
  }, [state]);\r
\r
  useEffect(() => {\r
    if (state === "loaded" && restoreFocus.current) headingRef.current?.focus();\r
  }, [state]);\r
\r
  return (\r
    <div ref={demoRef} className="w-full max-w-xs">\r
      {state === "loaded" ? (\r
        <div className="rounded-xl border border-slate-200 bg-white p-4">\r
          <h2 ref={headingRef} tabIndex={-1} className="text-sm font-semibold text-slate-900">\r
            {PRODUCT_ERROR.resultTitle}\r
          </h2>\r
          <ul className="mt-2 divide-y divide-slate-100 text-sm text-slate-700">\r
            {PRODUCT_ERROR.products.map((product) => (\r
              <li key={product} className="py-2">\r
                {product}\r
              </li>\r
            ))}\r
          </ul>\r
        </div>\r
      ) : (\r
        <ErrorState\r
          title={PRODUCT_ERROR.title}\r
          description={PRODUCT_ERROR.description}\r
          retryLabel={PRODUCT_ERROR.retry}\r
          retryingLabel={PRODUCT_ERROR.retrying}\r
          retrying={state === "retrying"}\r
          onRetry={() => setState("retrying")}\r
        />\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};