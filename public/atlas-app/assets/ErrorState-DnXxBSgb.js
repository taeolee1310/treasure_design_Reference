var e=`interface ErrorStateProps {\r
  readonly title: string;\r
  readonly description: string;\r
  readonly retryLabel: string;\r
  readonly retryingLabel: string;\r
  readonly retrying?: boolean;\r
  readonly onRetry: () => void;\r
}\r
\r
export function ErrorState({\r
  title,\r
  description,\r
  retryLabel,\r
  retryingLabel,\r
  retrying = false,\r
  onRetry,\r
}: ErrorStateProps) {\r
  return (\r
    <div className="grid justify-items-center rounded-xl border border-slate-200 bg-white p-6 text-center">\r
      <span\r
        aria-hidden="true"\r
        className="mb-3 grid size-9 place-items-center rounded-full bg-rose-100 font-bold text-rose-700"\r
      >\r
        !\r
      </span>\r
      <div role="alert">\r
        <p className="text-base font-semibold text-slate-900">{title}</p>\r
        <p className="mt-1 text-sm text-slate-600">{description}</p>\r
      </div>\r
      <button\r
        type="button"\r
        aria-disabled={retrying}\r
        onClick={() => {\r
          if (!retrying) onRetry();\r
        }}\r
        className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 aria-disabled:cursor-wait aria-disabled:opacity-70"\r
      >\r
        {retrying ? retryingLabel : retryLabel}\r
      </button>\r
      <p role="status" className="sr-only">\r
        {retrying ? retryingLabel : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};