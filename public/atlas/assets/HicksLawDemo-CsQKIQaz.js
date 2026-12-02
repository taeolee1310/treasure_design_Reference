var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["example", "구글 예시"],\r
  ["a", "선택지 12개"],\r
  ["b", "묶어서 4개"],\r
] as const;\r
\r
type Mode = (typeof MODES)[number][0];\r
type HomeLayout = "portal" | "single";\r
\r
const PORTAL_MENUS = [\r
  "뉴스",\r
  "쇼핑",\r
  "지도",\r
  "메일",\r
  "날씨",\r
  "증권",\r
  "웹툰",\r
  "블로그",\r
  "카페",\r
  "동영상",\r
  "사전",\r
  "책",\r
] as const;\r
\r
export function HicksLawDemo() {\r
  const [mode, setMode] = useState<Mode>("example");\r
  const [layout, setLayout] = useState<HomeLayout>("single");\r
  const [query, setQuery] = useState("근처 카페");\r
  const [searched, setSearched] = useState(false);\r
\r
  const statusText =\r
    mode === "a"\r
      ? "고를 것이 많을수록 결정이 느려져요"\r
      : mode === "b"\r
        ? "자주 찾는 것부터 묶어 줄이면 빨리 골라요"\r
        : layout === "portal"\r
          ? "메뉴가 한꺼번에 많으면 어디부터 눌러야 할지 시선이 흩어져요"\r
          : searched\r
            ? \`'\${query || "근처 카페"}' 검색 결과 · 첫 화면에 검색창 하나만 두면 망설임 없이 바로 시작해요\`\r
            : "첫 화면에 검색창 하나만 두어 바로 검색을 시작해 보세요";\r
\r
  return (\r
    <section className="grid w-80 gap-3 text-slate-900">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">\r
        <legend className="sr-only">비교</legend>\r
        {MODES.map(([value, label]) => (\r
          <label\r
            key={value}\r
            className="flex-1 cursor-pointer rounded-md py-1.5 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="hicks-law-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="min-h-48 rounded-3xl border border-slate-200 bg-white p-4">\r
        {mode === "example" ? (\r
          <div className="flex flex-col gap-2">\r
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
              <span className="font-semibold text-slate-700">구글</span>\r
              <span>공식 동작을 바탕으로 재구성한 예시</span>\r
            </div>\r
            <div className="flex h-36 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-2.5">\r
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/70 p-0.5 text-[11px]">\r
                <button\r
                  type="button"\r
                  aria-pressed={layout === "portal"}\r
                  onClick={() => {\r
                    setLayout("portal");\r
                    setSearched(false);\r
                  }}\r
                  className={\`rounded-md py-1 font-semibold \${\r
                    layout === "portal"\r
                      ? "bg-white text-slate-900 shadow-xs"\r
                      : "text-slate-600 hover:text-slate-900"\r
                  }\`}\r
                >\r
                  메뉴 12개\r
                </button>\r
                <button\r
                  type="button"\r
                  aria-pressed={layout === "single"}\r
                  onClick={() => setLayout("single")}\r
                  className={\`rounded-md py-1 font-semibold \${\r
                    layout === "single"\r
                      ? "bg-white text-blue-700 shadow-xs"\r
                      : "text-slate-600 hover:text-slate-900"\r
                  }\`}\r
                >\r
                  검색창 하나\r
                </button>\r
              </div>\r
              {layout === "portal" ? (\r
                <div className="grid grid-cols-4 gap-1 text-[11px]">\r
                  {PORTAL_MENUS.map((menu) => (\r
                    <span\r
                      key={menu}\r
                      className="rounded-md border border-slate-200 bg-white py-1 text-center text-slate-700"\r
                    >\r
                      {menu}\r
                    </span>\r
                  ))}\r
                </div>\r
              ) : (\r
                <div className="flex flex-1 flex-col items-center justify-center gap-2">\r
                  <p className="text-sm font-bold tracking-tight text-slate-800">Google</p>\r
                  <form\r
                    onSubmit={(event) => {\r
                      event.preventDefault();\r
                      setSearched(true);\r
                    }}\r
                    className="flex w-full items-center gap-1.5 rounded-full border border-slate-300 bg-white py-1 pr-1 pl-3"\r
                  >\r
                    <input\r
                      type="text"\r
                      aria-label="검색어"\r
                      value={query}\r
                      onChange={(event) => {\r
                        setQuery(event.target.value);\r
                        setSearched(false);\r
                      }}\r
                      className="min-w-0 flex-1 bg-transparent text-xs text-slate-900 outline-none"\r
                    />\r
                    <button\r
                      type="submit"\r
                      className="shrink-0 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-blue-700"\r
                    >\r
                      검색\r
                    </button>\r
                  </form>\r
                  {searched ? (\r
                    <p className="text-[11px] font-medium text-blue-700">\r
                      {query || "근처 카페"} 검색 결과 · 도보 3분 로스터리 카페\r
                    </p>\r
                  ) : null}\r
                </div>\r
              )}\r
            </div>\r
          </div>\r
        ) : mode === "a" ? (\r
          <>\r
            <p className="mb-2 text-sm font-bold">무엇을 도와드릴까요?</p>\r
            <div className="grid grid-cols-3 gap-1 text-xs">\r
              {[\r
                "주문 조회",\r
                "배송 문의",\r
                "환불",\r
                "교환",\r
                "쿠폰",\r
                "포인트",\r
                "회원 정보",\r
                "비밀번호",\r
                "알림",\r
                "결제 수단",\r
                "주소",\r
                "탈퇴",\r
              ].map((item) => (\r
                <button\r
                  key={item}\r
                  type="button"\r
                  className="rounded-md border border-slate-200 py-1.5"\r
                >\r
                  {item}\r
                </button>\r
              ))}\r
            </div>\r
          </>\r
        ) : (\r
          <>\r
            <p className="mb-2 text-sm font-bold">무엇을 도와드릴까요?</p>\r
            <div className="grid grid-cols-2 gap-2 text-sm">\r
              {["주문과 배송", "환불과 교환", "혜택", "내 정보"].map((item) => (\r
                <button\r
                  key={item}\r
                  type="button"\r
                  className="rounded-lg border border-slate-200 py-3 font-semibold"\r
                >\r
                  {item}\r
                </button>\r
              ))}\r
            </div>\r
          </>\r
        )}\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {statusText}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};