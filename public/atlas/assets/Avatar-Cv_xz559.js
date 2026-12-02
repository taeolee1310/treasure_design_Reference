var e=`import { useState } from "react";\r
\r
export interface AvatarProps {\r
  readonly name: string;\r
  readonly src?: string;\r
  readonly size?: number;\r
}\r
\r
const colors = [\r
  "bg-amber-100 text-amber-800",\r
  "bg-sky-100 text-sky-800",\r
  "bg-emerald-100 text-emerald-800",\r
  "bg-rose-100 text-rose-800",\r
] as const;\r
\r
/**\r
 * Picture of a person, or their initial on a colour picked from the name when there is no\r
 * picture or it fails to load. The image's alt is the name; the initial is hidden from\r
 * screen readers and the name is given once as the element's label.\r
 */\r
export function Avatar({ name, src, size = 40 }: AvatarProps) {\r
  const [failedSrc, setFailedSrc] = useState<string | null>(null);\r
  const showImage = src !== undefined && failedSrc !== src;\r
  const color =\r
    colors[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % colors.length];\r
\r
  return (\r
    <span\r
      className="inline-grid shrink-0 overflow-hidden rounded-full"\r
      style={{ width: size, height: size }}\r
    >\r
      {showImage ? (\r
        <img\r
          src={src}\r
          alt={name}\r
          onError={() => setFailedSrc(src)}\r
          className="size-full object-cover"\r
        />\r
      ) : (\r
        <span\r
          role="img"\r
          aria-label={name}\r
          className={\`grid size-full place-items-center font-semibold \${color}\`}\r
          style={{ fontSize: size * 0.4 }}\r
        >\r
          <span aria-hidden="true">{[...name][0]}</span>\r
        </span>\r
      )}\r
    </span>\r
  );\r
}\r
`;export{e as default};