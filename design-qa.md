# Design QA — compact responsive quiz layout

## Comparison target

- Source visual truth: `C:\Users\user\AppData\Local\Temp\codex-clipboard-28e4947e-a1e2-46a9-aa7d-2790e764b32b.png`
- Source state: 이전 화면의 큰 히어로 영역. 이번 작업은 이를 그대로 복제하는 것이 아니라, 사용자 지시에 따라 제거하고 학습 도구와 문제를 첫 화면에 배치하는 변환 작업이다.
- Implementation desktop: `C:\Users\user\Desktop\MAIN_ing\10_Projects\ETRI_RTL\guawk\systemverilog-quiz\qa-evidence\implementation-desktop-viewport.png`
- Implementation mobile: `C:\Users\user\Desktop\MAIN_ing\10_Projects\ETRI_RTL\guawk\systemverilog-quiz\qa-evidence\implementation-mobile-viewport.png`
- Side-by-side comparison: `C:\Users\user\Desktop\MAIN_ing\10_Projects\ETRI_RTL\guawk\systemverilog-quiz\qa-evidence\comparison-desktop.png`

## Capture details

- Source pixels: 923 × 421. CSS viewport and device density are unavailable because it is a supplied raster screenshot; compared at its native pixel dimensions.
- Desktop implementation: 1440 × 1000 pixels, 1440 × 1000 CSS viewport, device scale factor 1.
- Mobile implementation: 390 × 844 pixels, 390 × 844 CSS viewport, device scale factor 1. The document client width is 375px after the browser scrollbar; measured horizontal overflow is 0px.
- State: 전체 유형, 전체 난이도, 1번 문제, 번호 팔레트 접힘, 진도 초기화.

## Full-view comparison evidence

- 이전 화면은 대형 제목과 소개 문구가 첫 화면 대부분을 점유한다.
- 변경 화면은 히어로를 제거하고, 진도·유형·난이도·학습 동작·번호 이동을 상단 도구 모음으로 압축한 뒤 문제 카드를 바로 노출한다.
- 데스크톱에서 문제 카드는 y=277px, 모바일에서 y=484px부터 시작한다.
- 데스크톱과 390px 모바일 모두 가로 스크롤이나 잘린 지속 컨트롤이 없다.

## Focused region comparison

별도 확대 비교는 필요하지 않았다. 최종 데스크톱·모바일 캡처에서 문제 유형 버튼, 난이도 선택, 학습 동작, 번호 이동, 문제 문구와 입력 영역이 모두 판독 가능한 크기로 보이며, 이미지·로고·비표준 아이콘 같은 별도 자산도 사용하지 않는다.

## Required fidelity surfaces

- Fonts and typography: Apple 시스템 폰트 우선 스택과 기존의 굵기 체계를 유지했다. 큰 디스플레이 타이포그래피를 제거하고 문제 제목이 가장 강한 정보 계층이 되도록 했다. 모바일 줄바꿈은 카드 안에서 자연스럽고 잘림이 없다.
- Spacing and layout rhythm: 데스크톱은 1180px 콘텐츠 폭에서 상단 도구 모음과 문제 카드가 18px 간격으로 이어진다. 모바일은 12px 외곽 여백과 8–12px 카드 간격을 사용하며, 430px 이하에서 난이도와 학습 동작을 나란히 배치해 세로 길이를 줄였다.
- Colors and visual tokens: 기존의 Apple 스타일 회색 표면, 흰 카드, 파란 활성 상태, 초록/빨강 결과 색을 유지했다. 텍스트와 배경 대비에 영향을 주는 신규 색상은 추가하지 않았다.
- Image quality and asset fidelity: 페이지 UI에는 래스터 이미지, 대체 로고, CSS 일러스트레이션이 없다. 비교용 캡처만 원본 비율을 유지해 고품질 보간으로 배치했다.
- Copy and content: 학습 도구 이름과 문제 콘텐츠는 유지했고, 큰 홍보성 문구만 제거했다. `SystemVerilog 실전 퀴즈 180문제`는 화면 낭독기용 제목으로 남겼다.
- Accessibility and states: 의미 있는 `h1`, 학습 도구 `aria-label`, 실제 `button`, `select`, `details/summary`를 사용한다. 포커스 표시와 reduced-motion 규칙을 유지했다.

## Primary interactions tested

- 1번 문제에 `logic` 입력 후 채점: 정답 피드백과 진도 갱신 확인.
- 번호 팔레트 열기: 180개 번호 버튼 렌더링 확인.
- 180번 버튼 선택: `180 / 180`과 해당 문제로 이동 확인.
- 초기화: 진도와 현재 문제 초기화 확인.
- 브라우저 콘솔 오류: 0건.

## Findings

- 남아 있는 P0/P1/P2 문제 없음.

## Comparison history

1. 초기 모바일 비교에서 430px 이하 도구 모음이 모두 한 열로 쌓여 문제 시작점이 y=548px이었다. 이를 P2 밀도 문제로 분류했다.
2. `src/styles.css`의 430px 이하 레이아웃에서 난이도와 학습 동작을 2열로 묶고, 유형과 번호 이동만 전체 폭으로 유지했다.
3. 수정 후 390px 캡처에서 문제 시작점이 y=484px로 64px 당겨졌고, 모든 버튼이 카드 안에 남으며 수평 overflow는 0px이다.

## Implementation checklist

- [x] 대형 히어로 제거
- [x] 기존 사이드바 기능을 상단 도구 모음으로 이동
- [x] 번호 팔레트를 상단 접이식 영역으로 이동
- [x] 390px 모바일에서 레이아웃·줄바꿈·수평 overflow 확인
- [x] 주요 상호작용과 콘솔 오류 확인
- [x] 컴포넌트 테스트와 프로덕션 빌드 확인

## Follow-up polish

- 현재 릴리스에 필요한 추가 P3 수정 없음.

final result: passed
