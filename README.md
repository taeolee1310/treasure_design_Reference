# UI/UX 보물창고

프로덕트 디자이너를 위한 레퍼런스 사이트 32곳을 모은 갤러리입니다. 썸네일과 설명으로 훑어보고, 막막할 때는 고민을 적어서 어디서 시작하면 좋을지 추천받을 수 있습니다.

**https://ui-ux-treasure.vercel.app**

## 무엇을 할 수 있나

- **상황별로 둘러보기:** 화면 설계, 무드 수집, 안목 키우기, 제작, 커리어까지 6개 카테고리로 나눴습니다.
- **고민으로 찾기:** "무드보드 어떻게 시작하지", "그 핀터레스트처럼 생긴 레이아웃 이름이 뭐지"처럼 말하듯 적으면 맞는 사이트와 보는 순서를 알려줍니다.
- **고민 칩 11개:** 자주 막히는 지점마다 큐레이션한 추천 경로가 있습니다. 순서대로 번호가 붙은 카드와 한 줄 가이드가 나옵니다.
- **찜하기:** 카드의 하트를 누르면 "찜" 카테고리(가장 앞 칩)에 모이고, 전체 보기에서도 맨 위에 나옵니다. 이 브라우저의 localStorage에만 저장되어 시크릿 모드나 다른 기기·브라우저에서는 보이지 않습니다. 처음 찜할 때 화면 아래에 이 내용을 한 번 알려 주고("알겠어요"를 누르면 다시 나오지 않음), 찜 목록 위에도 늘 같은 문장을 보여 줍니다.
- **추천 이유 표시:** 결과 카드마다 왜 추천했는지 보여줍니다.
- **모바일과 다크모드**를 지원하고, 모션은 첫 화면과 카드 등장 정도로 최소한만 씁니다.

## 기술 스택

React 19, TypeScript, Tailwind CSS v4, Vite, lucide-react. 서버 없이 정적 파일로 배포됩니다.

```bash
npm install
npm run dev       # 개발 서버
npm run build     # 타입 검사 + 빌드 (dist/)
npm run preview   # 빌드 결과 미리보기
npm test          # 검색 정확도 테스트
```

## 검색은 이렇게 동작합니다

서버나 외부 API 없이 브라우저에서 모두 처리합니다. 코드는 [src/lib/search.ts](src/lib/search.ts)에 있습니다.

1. **개념 사전.** "막막해요", "뭐라고 부르더라" 같은 구어체와 영어 표현을 40여 개 개념(무드, 온보딩, 포트폴리오 등)으로 묶었습니다. 질문을 단어가 아니라 의도로 읽습니다.
2. **사이트별 가중치.** 사이트마다 어떤 개념에 강한지 1~3점으로 연결했습니다. 근거는 각 사이트를 직접 수집한 내용(제목, 소개 문구, 제목 태그)입니다.
3. **오타와 초성.** 자모 단위 편집 거리로 "무드보두"를, 초성 매칭으로 "ㅁㄷㅂㄷ"을 처리합니다.
4. **긴 표현 우선.** "브랜딩" 속의 "랜딩"이 따로 걸리지 않도록 긴 표현부터 잡고 이미 쓴 글자는 막습니다.
5. **경로 선택.** 핵심 개념이 하나라도 걸리거나 보조 개념이 둘 이상 걸려야 고민 경로를 보여줍니다.
6. **되묻기.** 막막함만 있고 내용이 없으면 "어떤 부분이 막막한가요?"라고 묻습니다. 맞는 곳이 없으면 가까운 고민 후보를 제안합니다.

## 구성

```
src/
  data/sites.ts        사이트 목록(카테고리별)
  lib/search.ts        고민 검색 엔진(개념 사전, 가중치, 추천 경로)
  lib/engine.ts        엔진과 사이트 데이터를 잇는 얇은 층
  lib/utils.ts         cn() 유틸 (shadcn 호환)
  components/          Hero, Toolbar, Results, SiteCard 등
  index.css            Tailwind 설정과 디자인 토큰(라이트/다크)
public/thumbs/         사이트 첫 화면 스크린샷 (2026년 10월 기준)
tests/                 검색 테스트
components.json        shadcn CLI 설정 (21st.dev 컴포넌트 추가용)
```

## 사이트 추가하기

1. [src/data/sites.ts](src/data/sites.ts)의 맞는 카테고리에 항목을 추가합니다.
2. 썸네일을 `public/thumbs/`에 `이름을-소문자-하이픈.jpg`로 넣습니다. 예: `land-book.jpg`
3. [src/lib/search.ts](src/lib/search.ts)에서 두 가지를 채웁니다.
   - `WEIGHTS_SRC`에 개념 가중치를 추가합니다. 예: `"새 사이트":"landing3 web2"`
   - `TAGS`에 검색에 걸릴 키워드를 추가합니다.
4. `npm test`로 기존 질문의 결과가 바뀌지 않았는지 확인합니다.

테스트는 구어체 질문 60여 개에 정답 사이트를 정해 두고, 상위 결과에 나오는지 확인합니다. 새로 발견한 엉뚱한 추천은 `tests/search.test.mjs`에 질문을 추가해서 고정하세요.

## 21st.dev 컴포넌트 추가하기

`@/` 경로 별칭과 `components.json`이 설정되어 있어서 shadcn CLI로 바로 추가할 수 있습니다. 컴포넌트마다 라이선스가 다르니 가져오기 전에 확인하세요.

```bash
npx shadcn@latest add "https://21st.dev/r/<작성자>/<컴포넌트>"
```

## 21st.dev에서 가져온 아이디어

Text Rotate와 Spotlight Card는 새 의존성 없이 CSS로 구현했고, FadeContent만 gsap을 씁니다.

| 효과 | 쓰이는 곳 | 출처와 처리 |
| --- | --- | --- |
| Text Rotate | 첫 화면의 "혹시 이런 고민이세요?" 문구가 돌아가고, 누르면 그 고민으로 검색 | [Daniel Petho](https://21st.dev/@danielpetho/components/text-rotate) (MIT). 공개된 동작 명세를 따라 `motion` 없이 직접 구현 → [src/components/ui/text-rotate.tsx](src/components/ui/text-rotate.tsx) |
| Spotlight Card | 카드에 마우스를 올리면 따라오는 은은한 빛 | [Hossain Jahed](https://21st.dev/@jahed/components/spotlight-card). 소스가 로그인 뒤에 있고 라이선스 표기가 없어 코드는 보지 않았고, 효과 아이디어만 참고해 직접 구현 → [src/components/SiteCard.tsx](src/components/SiteCard.tsx) |
| FadeContent | 섹션 제목이 흐릿하게 초점이 맞으며 나타나고, 카드가 스크롤에 맞춰 차례로 나타남 | [React Bits](https://reactbits.dev) 컴포넌트를 그대로 가져옴(gsap 사용). 라이선스는 가져오기 전에 확인하세요 → [src/components/ui/fade-content.tsx](src/components/ui/fade-content.tsx) |

`AI prompt Box`도 검토했지만 framer-motion과 radix 의존성이 붙고 파일·음성 기능까지 있어서 이 서비스에는 무거워 제외했습니다.

## UI 용어 사전 (/atlas)

화면 맨 위에 떠 있는 글래스 노치 탭으로 두 화면을 오갑니다. 왼쪽 **보물창고**(`/`)는 이 레퍼런스 갤러리이고, 오른쪽 **UI 용어 사전**(`/atlas/`)은 UI 패턴 523개(40개 주제)를 데모와 함께 보는 [UI Pattern Atlas](https://github.com/ydj515/ui-pattern-atlas)입니다. 보물창고 첫 화면 안내 칸의 "UI 이름과 쓰임새가 궁금할 때"로도 들어갑니다.

- **새로 불러오지 않는 전환:** 사이트는 언제나 보물창고 문서로 열리고, UI 용어 사전은 그 안의 iframe에 처음부터 미리 불러 둡니다. 탭을 누르면 보이는 화면만 바뀌어서(150ms 페이드, 선택 표시는 250ms 이동) 끊김이 없고, 각 화면의 스크롤·검색어·열어 본 항목이 그대로 남습니다.
- **주소:** 주소창은 `/`와 `/atlas/...`를 씁니다. UI 용어 사전 안에서 항목을 열면 바깥 주소도 따라 바뀌고, 깊은 주소로 바로 들어오기·새로고침·뒤로가기가 됩니다. UI 용어 사전 앱의 실제 파일은 `/atlas-app/`에 있고, iframe 밖에서 직접 열면 `/atlas/...`로 옮겨 갑니다.
- **노치:** 맨 위에 있거나 위로 스크롤하면 보이고, 아래로 스크롤하면 숨습니다. 보이는 동안 각 화면의 고정 바(보물창고 카테고리 바, UI 용어 사전 헤더·목차 바)는 `--site-notch-space`만큼 내려와 노치 아래에 붙습니다. 색은 지금 보이는 화면의 테마를 따릅니다.
- **공용 파일:** 노치, 화면 바꾸기, 맨 위로 버튼(페이지를 절반 넘게 내리면 나타남)은 모두 [public/site-chrome.js](public/site-chrome.js)에 있습니다. Shadow DOM이라 두 앱의 CSS와 섞이지 않습니다.
- **출처:** ydj515/ui-pattern-atlas, MIT License. 라이선스 전문은 [public/atlas-app/LICENSE.txt](public/atlas-app/LICENSE.txt)에 있습니다.
- **소스:** 원본 저장소의 `treasure-embed` 브랜치에서 두 곳만 고쳤습니다. 언어 경로에 주소 접두어를 붙이는 부분과, 보물창고 안에서 원래 맨 위로 버튼을 숨기는 부분입니다. 루트에서 빌드하면 원래와 같습니다.
- **다시 반영하기:** 원본 폴더에서 빌드한 뒤 [scripts/sync-atlas.mjs](scripts/sync-atlas.mjs)로 옮깁니다. 이 스크립트가 `public/atlas-app/`을 바꾸고, `_redirects`를 지우고, 라이선스를 복사하고, 바깥 틀을 넣습니다. Windows에서는 Git Bash가 `/atlas-app/`을 경로로 바꿔 버리니 빌드는 PowerShell에서 실행하세요.

```powershell
# 원본 폴더에서
corepack pnpm install --frozen-lockfile
corepack pnpm exec vite build --base=/atlas-app/ --outDir dist-atlas --emptyOutDir
# 보물창고 폴더에서
node scripts/sync-atlas.mjs <원본 폴더>
```

- **주소 규칙(`vercel.json`):** `/atlas`, `/atlas/...`는 보물창고 문서(`/index.html`)로, `/atlas-app/...`과 `/atlas-app/en/...`의 깊은 주소는 각 언어의 `index.html`로 보냅니다(`assets/`처럼 파일이 있는 곳은 제외). 비밀번호 문은 모든 주소에 똑같이 걸립니다.

## 비밀번호

개인용 사이트라서 전체에 6자리 비밀번호를 걸어 두었습니다. [middleware.ts](middleware.ts)가 Vercel에서 캐시보다 앞에 실행되기 때문에, 로그인 전에는 HTML·JS·이미지 어느 것도 내려가지 않고 [로그인 화면](gate/page.ts)만 나갑니다.

- **비밀번호는 코드에 없습니다.** Vercel 환경 변수 `SITE_PASSWORD`에 6자리 숫자를 넣어야 하고, 값은 저장소에 올리지 않습니다. 변수가 없으면 사이트는 열리지 않습니다(503).
- Vercel 프로젝트 → Settings → Environment Variables에서 `SITE_PASSWORD`를 Production(필요하면 Preview도)에 추가한 뒤 다시 배포합니다.
- 비밀번호를 바꾸면 이전에 로그인한 기기는 모두 로그아웃됩니다.
- 틀리면 0.9초 늦게 거절합니다. 6자리 숫자는 경우의 수가 100만 개라서, 시도 횟수 제한은 Vercel 대시보드 → Firewall → Rate Limit에서 `/__login` 경로에 걸어 두세요(예: 분당 10회).
- 테스트: `node tests/gate.test.mjs` (테스트용 값만 씁니다).

## 배포

GitHub 저장소를 Vercel에 연결해 두었습니다. `main`에 push하면 `vercel.json` 설정(Vite, `dist`)대로 자동 빌드·배포됩니다.

## 참고

- 썸네일은 스크린샷 서비스로 받아 저장한 이미지입니다. 각 사이트의 저작권은 해당 사이트에 있습니다.
- 아이콘, 폰트, 목업을 상업적으로 쓸 때는 각 사이트의 라이선스를 확인하세요.
- 원본 레퍼런스 목록은 2026년 10월 13일 기준입니다.
