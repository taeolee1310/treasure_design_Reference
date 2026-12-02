var e=`export type LoadingButtonState = "idle" | "loading" | "success" | "error";\r
\r
export interface LoadingButtonProps {\r
  readonly state: LoadingButtonState;\r
  readonly onClick: () => void;\r
  readonly labels: Record<LoadingButtonState, string>;\r
}\r
\r
const tone: Record<LoadingButtonState, string> = {\r
  idle: "bg-slate-900 text-white hover:bg-slate-700",\r
  loading: "bg-slate-700 text-white",\r
  success: "bg-emerald-600 text-white",\r
  error: "bg-rose-600 text-white hover:bg-rose-500",\r
};\r
\r
/**\r
 * Button that shows its own progress: a spinner while the request runs, then success or\r
 * failure in place. It keeps its width so the layout does not jump, ignores clicks while\r
 * busy (aria-disabled instead of disabled, so focus stays on it), and announces each\r
 * state through a polite live region.\r
 */\r
export function LoadingButton({ state, onClick, labels }: LoadingButtonProps) {\r
  const busy = state === "loading";\r
  return (\r
    <>\r
      <button\r
        type="button"\r
        aria-disabled={busy || undefined}\r
        aria-busy={busy || undefined}\r
        onClick={() => {\r
          if (!busy && state !== "success") onClick();\r
        }}\r
        className={\`inline-flex h-10 min-w-36 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none \${tone[state]}\`}\r
      >\r
        {state === "loading" ? (\r
          <span\r
            aria-hidden="true"\r
            className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"\r
          />\r
        ) : null}\r
        {state === "success" ? <span aria-hidden="true">✓</span> : null}\r
        {state === "error" ? <span aria-hidden="true">!</span> : null}\r
        {labels[state]}\r
      </button>\r
      <span role="status" className="sr-only">\r
        {state === "idle" ? "" : labels[state]}\r
      </span>\r
    </>\r
  );\r
}\r
`;export{e as default};