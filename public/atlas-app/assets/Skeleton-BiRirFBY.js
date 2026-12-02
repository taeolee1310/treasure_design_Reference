var e=`import type { ReactNode } from "react";\r
\r
/** A single placeholder block. Size it with utility classes to match the real content. */\r
export function Skeleton({ className = "" }: { readonly className?: string }) {\r
  return (\r
    <div\r
      aria-hidden="true"\r
      className={\`animate-pulse rounded-md bg-slate-200 motion-reduce:animate-none \${className}\`}\r
    />\r
  );\r
}\r
\r
export interface SkeletonRegionProps {\r
  readonly loading: boolean;\r
  /** Placeholder layout shown while loading. */\r
  readonly fallback: ReactNode;\r
  readonly children: ReactNode;\r
  /** Announced once to screen reader users while loading. */\r
  readonly loadingLabel?: string;\r
}\r
\r
/**\r
 * Wraps content that is still loading. Marks the region busy, announces a\r
 * single status message and swaps the placeholders for content when ready.\r
 */\r
export function SkeletonRegion({\r
  loading,\r
  fallback,\r
  children,\r
  loadingLabel = "Loading…",\r
}: SkeletonRegionProps) {\r
  return (\r
    <div aria-busy={loading}>\r
      <span role="status" className="sr-only">\r
        {loading ? loadingLabel : ""}\r
      </span>\r
      {loading ? fallback : children}\r
    </div>\r
  );\r
}\r
`;export{e as default};