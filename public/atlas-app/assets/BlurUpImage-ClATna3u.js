var e=`import { useEffect, useRef, useState } from "react";\r
\r
export interface BlurUpImageProps {\r
  /** Full image. Leave undefined while its URL is still being fetched. */\r
  readonly src?: string;\r
  /** A tiny version of the same image (about 16–32 px wide, often inlined as a data URL). */\r
  readonly placeholderSrc: string;\r
  readonly alt: string;\r
  readonly width: number;\r
  readonly height: number;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Image that starts as a blurred tiny preview and fades to the full image once loaded.\r
 *\r
 * The box keeps the final aspect ratio from the start, so nothing jumps when the image\r
 * arrives. The preview is decorative; only the real image carries the alt text.\r
 */\r
export function BlurUpImage({\r
  src,\r
  placeholderSrc,\r
  alt,\r
  width,\r
  height,\r
  className = "",\r
}: BlurUpImageProps) {\r
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);\r
  const imgRef = useRef<HTMLImageElement>(null);\r
  const loaded = src !== undefined && loadedSrc === src;\r
\r
  useEffect(() => {\r
    // A cached image can finish before React attaches onLoad.\r
    if (src && imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoadedSrc(src);\r
  }, [src]);\r
\r
  return (\r
    <div\r
      className={\`relative overflow-hidden bg-slate-200 \${className}\`}\r
      style={{ aspectRatio: \`\${width} / \${height}\` }}\r
    >\r
      <img\r
        src={placeholderSrc}\r
        alt=""\r
        aria-hidden="true"\r
        className="absolute inset-0 size-full scale-110 object-cover blur-lg"\r
      />\r
      {src ? (\r
        <img\r
          ref={imgRef}\r
          src={src}\r
          alt={alt}\r
          width={width}\r
          height={height}\r
          decoding="async"\r
          onLoad={() => setLoadedSrc(src)}\r
          className={\`absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none \${\r
            loaded ? "opacity-100" : "opacity-0"\r
          }\`}\r
        />\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};