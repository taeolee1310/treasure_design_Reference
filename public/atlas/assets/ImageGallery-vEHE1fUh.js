var e=`import { useId, useState, type ReactNode } from "react";\r
\r
export interface GalleryImage {\r
  readonly id: string;\r
  readonly alt: string;\r
  /** The picture itself (an <img> or any visual); alt is applied by the gallery. */\r
  readonly render: (size: "large" | "thumb") => ReactNode;\r
}\r
\r
export interface ImageGalleryProps {\r
  readonly label: string;\r
  readonly images: readonly GalleryImage[];\r
  readonly thumbLabel?: (image: GalleryImage, index: number, total: number) => string;\r
}\r
\r
/**\r
 * Large picture with a row of thumbnails underneath (product photos). Thumbnails are\r
 * buttons named after their picture and position; the chosen one has aria-current.\r
 */\r
export function ImageGallery({\r
  label,\r
  images,\r
  thumbLabel = (image, index, total) => \`\${index + 1} / \${total}, \${image.alt}\`,\r
}: ImageGalleryProps) {\r
  const id = useId();\r
  const [index, setIndex] = useState(0);\r
  const current = images[index]!;\r
\r
  return (\r
    <section aria-label={label} className="space-y-2">\r
      <figure\r
        id={id}\r
        role="img"\r
        aria-label={current.alt}\r
        className="aspect-square overflow-hidden rounded-xl bg-slate-100"\r
      >\r
        {current.render("large")}\r
      </figure>\r
      {/* Visible name of the picture; the figure already carries it for screen readers. */}\r
      <p aria-hidden="true" className="text-center text-xs text-slate-500">\r
        {current.alt}\r
      </p>\r
      <div className="grid grid-cols-4 gap-2">\r
        {images.map((image, imageIndex) => (\r
          <button\r
            key={image.id}\r
            type="button"\r
            aria-label={thumbLabel(image, imageIndex, images.length)}\r
            aria-current={imageIndex === index ? "true" : undefined}\r
            aria-controls={id}\r
            onClick={() => setIndex(imageIndex)}\r
            className="aspect-square overflow-hidden rounded-lg bg-slate-100 ring-offset-2 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-[current=true]:ring-2 aria-[current=true]:ring-slate-900"\r
          >\r
            <span aria-hidden="true">{image.render("thumb")}</span>\r
          </button>\r
        ))}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};