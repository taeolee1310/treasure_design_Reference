var e=`// QR encoder for short links: byte mode, error correction level M, versions 1–3\r
// (up to 42 bytes). Kept here so the component stays copy-paste ready.\r
const CAPACITY = [\r
  { version: 1, data: 16, ec: 10, align: [] as number[] },\r
  { version: 2, data: 28, ec: 16, align: [6, 18] },\r
  { version: 3, data: 44, ec: 26, align: [6, 22] },\r
];\r
\r
function multiply(x: number, y: number) {\r
  let z = 0;\r
  for (let i = 7; i >= 0; i--) {\r
    z = (z << 1) ^ ((z >>> 7) * 0x11d);\r
    z ^= ((y >>> i) & 1) * x;\r
  }\r
  return z;\r
}\r
\r
function errorCorrection(data: readonly number[], degree: number) {\r
  const divisor = new Array<number>(degree).fill(0);\r
  divisor[degree - 1] = 1;\r
  let root = 1;\r
  for (let i = 0; i < degree; i++) {\r
    for (let j = 0; j < degree; j++) {\r
      divisor[j] = multiply(divisor[j]!, root);\r
      if (j + 1 < degree) divisor[j] = divisor[j]! ^ divisor[j + 1]!;\r
    }\r
    root = multiply(root, 0x02);\r
  }\r
  const result = new Array<number>(degree).fill(0);\r
  for (const byte of data) {\r
    const factor = byte ^ result.shift()!;\r
    result.push(0);\r
    divisor.forEach((coefficient, i) => {\r
      result[i] = result[i]! ^ multiply(coefficient, factor);\r
    });\r
  }\r
  return result;\r
}\r
\r
/** Returns the module matrix (true = dark) for \`text\`. Throws when it is too long. */\r
export function encodeQr(text: string): boolean[][] {\r
  const bytes = Array.from(new TextEncoder().encode(text));\r
  const spec = CAPACITY.find((item) => bytes.length <= (item.data * 8 - 12) / 8);\r
  if (!spec) throw new Error("QR text is too long for versions 1-3");\r
\r
  const bits: number[] = [];\r
  const push = (value: number, length: number) => {\r
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);\r
  };\r
  push(0b0100, 4);\r
  push(bytes.length, 8);\r
  bytes.forEach((byte) => push(byte, 8));\r
  push(0, Math.min(4, spec.data * 8 - bits.length));\r
  while (bits.length % 8) bits.push(0);\r
  const data: number[] = [];\r
  for (let i = 0; i < bits.length; i += 8)\r
    data.push(bits.slice(i, i + 8).reduce((byte, bit) => (byte << 1) | bit, 0));\r
  for (let pad = 0xec; data.length < spec.data; pad ^= 0xec ^ 0x11) data.push(pad);\r
  const codewords = [...data, ...errorCorrection(data, spec.ec)];\r
\r
  const size = spec.version * 4 + 17;\r
  const modules = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));\r
  const fixed = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));\r
  const set = (x: number, y: number, dark: boolean) => {\r
    modules[y]![x] = dark;\r
    fixed[y]![x] = true;\r
  };\r
\r
  for (let i = 0; i < size; i++) {\r
    set(6, i, i % 2 === 0);\r
    set(i, 6, i % 2 === 0);\r
  }\r
  for (const [cx, cy] of [\r
    [3, 3],\r
    [size - 4, 3],\r
    [3, size - 4],\r
  ] as const) {\r
    for (let dy = -4; dy <= 4; dy++) {\r
      for (let dx = -4; dx <= 4; dx++) {\r
        const x = cx + dx;\r
        const y = cy + dy;\r
        const distance = Math.max(Math.abs(dx), Math.abs(dy));\r
        if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, distance !== 2 && distance !== 4);\r
      }\r
    }\r
  }\r
  const last = spec.align.length - 1;\r
  spec.align.forEach((ax, i) =>\r
    spec.align.forEach((ay, j) => {\r
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;\r
      for (let dy = -2; dy <= 2; dy++)\r
        for (let dx = -2; dx <= 2; dx++)\r
          set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);\r
    }),\r
  );\r
\r
  // Format information for level M (00) with mask 0.\r
  const format = 0;\r
  let remainder = format;\r
  for (let i = 0; i < 10; i++) remainder = (remainder << 1) ^ ((remainder >>> 9) * 0x537);\r
  const formatBits = ((format << 10) | remainder) ^ 0x5412;\r
  const bit = (i: number) => ((formatBits >>> i) & 1) === 1;\r
  for (let i = 0; i <= 5; i++) set(8, i, bit(i));\r
  set(8, 7, bit(6));\r
  set(8, 8, bit(7));\r
  set(7, 8, bit(8));\r
  for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));\r
  for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));\r
  for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));\r
  set(8, size - 8, true);\r
\r
  let index = 0;\r
  for (let right = size - 1; right >= 1; right -= 2) {\r
    if (right === 6) right = 5;\r
    for (let vertical = 0; vertical < size; vertical++) {\r
      for (let j = 0; j < 2; j++) {\r
        const x = right - j;\r
        const upward = ((right + 1) & 2) === 0;\r
        const y = upward ? size - 1 - vertical : vertical;\r
        if (fixed[y]![x]) continue;\r
        const dark =\r
          index < codewords.length * 8 &&\r
          ((codewords[index >>> 3]! >>> (7 - (index & 7))) & 1) === 1;\r
        index++;\r
        modules[y]![x] = dark !== ((x + y) % 2 === 0);\r
      }\r
    }\r
  }\r
  return modules;\r
}\r
\r
export interface QrShareProps {\r
  readonly url: string;\r
  /** Spoken name, e.g. "초대 링크 QR 코드". */\r
  readonly label: string;\r
  readonly size?: number;\r
}\r
\r
/**\r
 * QR code for a short link, drawn as one SVG path with the required quiet zone. Show\r
 * the link as text next to it too, for people who cannot scan.\r
 */\r
export function QrShare({ url, label, size = 160 }: QrShareProps) {\r
  const modules = encodeQr(url);\r
  const count = modules.length + 8;\r
  const path = modules\r
    .flatMap((row, y) => row.map((dark, x) => (dark ? \`M\${x + 4} \${y + 4}h1v1h-1z\` : "")))\r
    .join("");\r
  return (\r
    <svg\r
      role="img"\r
      aria-label={label}\r
      viewBox={\`0 0 \${count} \${count}\`}\r
      width={size}\r
      height={size}\r
      shapeRendering="crispEdges"\r
      className="rounded-lg bg-white"\r
    >\r
      <path d={path} fill="#0f172a" />\r
    </svg>\r
  );\r
}\r
`;export{e as default};