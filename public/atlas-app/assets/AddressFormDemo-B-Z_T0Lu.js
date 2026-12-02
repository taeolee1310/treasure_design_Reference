var e=`import { useState } from "react";\r
import { AddressForm } from "@/shared/ui/patterns/address-form/AddressForm";\r
\r
const ADDRESSES = [\r
  { zip: "04768", road: "서울 성동구 뚝섬로 273 (서울숲)" },\r
  { zip: "04769", road: "서울 성동구 서울숲길 17" },\r
];\r
\r
export function AddressFormDemo() {\r
  const [saved, setSaved] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">배송지 입력</h3>\r
      <AddressForm\r
        searchPlaceholder="서울숲"\r
        detailPlaceholder="101동 1203호"\r
        searchAddress={(query) =>\r
          query && "서울숲".includes(query.replace(/\\s/g, "")) ? ADDRESSES : []\r
        }\r
        onSave={(address) => setSaved(\`배송지를 저장했어요: \${address.road} \${address.detail}\`)}\r
        labels={{\r
          search: "주소 검색",\r
          searchButton: "검색",\r
          noResults: "찾는 주소가 없어요. 도로명이나 건물 이름으로 찾아보세요",\r
          manualEntry: "직접 입력하기",\r
          road: "주소",\r
          zip: "우편번호",\r
          picked: "선택한 주소",\r
          detail: "상세 주소",\r
          makeDefault: "기본 배송지로 저장",\r
          save: "배송지 저장",\r
        }}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {saved}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};