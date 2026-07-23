# SystemVerilog Quiz Design

## Goal

SystemVerilog 입문·복습용 문제를 브라우저에서 반복해서 풀 수 있는 한국어 정적 웹사이트를 만든다. 이론 빈칸, 코드 빈칸, 실행 결과 예측 문제를 충분히 제공하고 즉시 채점과 해설을 지원한다.

## Audience and scope

- 대상: SystemVerilog 문법과 RTL 기초를 퀴즈로 복습하려는 학습자
- 난이도: 기초 중심, 일부 중급 문법 포함
- 문제 수: 총 180문제
  - 이론 빈칸 60문제
  - 코드 빈칸 60문제
  - 실행 결과 60문제
- 포함 주제: ChipVerify SystemVerilog 튜토리얼 목차를 참고한 자료형, 배열, 제어 흐름, 함수·태스크, 클래스와 상속, 랜덤화·제약, 기능 커버리지, assertion, 인터페이스, 프로세스 간 통신, RTL 절차 블록
- 제외 범위: UVM, SVA 고급 시퀀스, DPI-C, 제약 솔버와 커버리지의 심화 기법

## User experience

첫 화면에서 전체 문제 수와 세 문제 유형을 보여준다. 사용자는 유형과 난이도를 필터링하거나 전체 문제를 무작위로 섞을 수 있다. 각 문제는 한 장씩 표시하며 답을 입력하거나 선택한 뒤 채점한다. 채점 후 정답, 해설, 핵심 개념을 즉시 확인하고 다음 문제로 이동한다.

보조 기능:

- 전체·정답·오답 진행률 표시
- 전체 번호 팔레트에서 원하는 문제로 즉시 이동
- 이전/다음 문제 이동
- 오답만 다시 풀기
- 답과 진행 상태를 브라우저에 자동 저장
- 전체 초기화
- 키보드로 답 입력과 제출

## Visual direction

Apple 제품 페이지와 설정 화면을 연상시키는 절제된 방향을 사용한다.

- 배경: 흰색과 매우 옅은 회색
- 타이포그래피: `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, sans-serif
- 포인트: 선명하지만 제한적으로 사용하는 Apple 계열 블루
- 구성: 넓은 여백, 큰 제목, 둥근 카드, 얇은 경계, 부드러운 그림자
- 모션: 짧은 opacity/translate 전환만 사용하며 `prefers-reduced-motion`을 존중
- 반응형: 데스크톱은 중앙 집중형 카드, 모바일은 화면 폭을 활용하는 단일 열

## Architecture

Vue 3와 Vite를 사용해 정적 사이트로 빌드한다. 문제 데이터는 `src/data/questions.js`, 순수 채점·필터·진도 로직은 `src/lib/quiz.js`, 화면은 `src/App.vue`에 둔다. 브라우저 저장은 별도 `src/lib/storage.js`로 분리한다. 서버나 외부 API는 사용하지 않는다.

GitHub Actions가 `main` 브랜치의 정적 빌드를 GitHub Pages에 배포한다. Vite의 base 경로는 저장소 이름인 `/systemverilog-quiz/`로 설정한다.

## Question model

각 문제는 다음 필드를 가진다.

- `id`: 영구 식별자
- `type`: `theory`, `code`, `output`
- `difficulty`: `easy`, `medium`
- `topic`: 표시용 주제
- `prompt`: 질문 본문
- `code`: 선택적인 SystemVerilog 코드
- `answer`: 정규화된 대표 정답
- `acceptedAnswers`: 허용할 대체 표기
- `explanation`: 채점 후 해설
- `hint`: 선택적인 힌트

문자열 답은 앞뒤 공백과 대소문자 차이를 무시한다. 숫자 문제는 문제에서 요구한 표기와 동등한 일반적인 표기를 허용한다. 복수 정답이 가능한 문제는 `acceptedAnswers`로 명시한다.

## Correctness and safety

- 모든 코드 예시는 SystemVerilog 문법으로 작성한다.
- 순차 논리에는 nonblocking, 조합 논리에는 blocking을 기본 원칙으로 설명한다.
- 실행 결과 문제는 결정적 결과만 묻고, race나 구현 의존 동작은 정답 문제로 사용하지 않는다.
- 사용자가 입력한 답은 Vue 텍스트 바인딩으로만 표시하며 HTML로 삽입하지 않는다.
- 저장 데이터가 손상되면 빈 진도로 복구한다.

## Validation

- Vitest로 답 정규화, 채점, 필터, 무작위 순서 보존, 진도 계산을 단위 테스트한다.
- 데이터 검증 테스트로 180문제, 유형별 60문제, 고유 ID, 필수 필드, 허용 유형·난이도를 확인한다.
- `npm run build`로 GitHub Pages용 정적 빌드를 검증한다.
- 배포 후 GitHub Pages URL이 HTTP 200을 반환하고 제목 및 주요 텍스트를 포함하는지 확인한다.
