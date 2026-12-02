var e=`import { ImageGallery } from "@/shared/ui/patterns/image-gallery/ImageGallery";\r
\r
const PHOTOS = [\r
  { id: "front", alt: "머그컵 정면", tone: "from-rose-200 to-rose-400", shape: "rounded-b-3xl" },\r
  {\r
    id: "side",\r
    alt: "머그컵 옆면과 손잡이",\r
    tone: "from-rose-200 to-rose-400",\r
    shape: "rounded-b-3xl rounded-r-full",\r
  },\r
  { id: "top", alt: "위에서 본 머그컵", tone: "from-rose-100 to-rose-300", shape: "rounded-full" },\r
  { id: "box", alt: "포장 상자", tone: "from-amber-100 to-amber-300", shape: "rounded-md" },\r
] as const;\r
\r
export function ImageGalleryDemo() {\r
  return (\r
    <div className="w-60">\r
      <ImageGallery\r
        label="상품 사진"\r
        thumbLabel={(image, index, total) => \`\${index + 1} / \${total}, \${image.alt}\`}\r
        images={PHOTOS.map((photo) => ({\r
          id: photo.id,\r
          alt: photo.alt,\r
          render: (size) => (\r
            <div className="grid size-full place-items-center bg-slate-50">\r
              <span\r
                className={\`block bg-gradient-to-br \${photo.tone} \${photo.shape} \${size === "large" ? "size-28" : "size-8"}\`}\r
              />\r
            </div>\r
          ),\r
        }))}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};