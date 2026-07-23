# SV Quiz

SystemVerilog 핵심을 짧은 한글 문제로 반복 학습하는 정적 웹사이트입니다.

## 문제 구성

- 이론 빈칸 60문제
- 코드 빈칸 60문제
- 실행 결과 60문제
- 기초·중급 난이도

자료형, 배열, 제어 흐름, 함수·태스크, 클래스와 상속, 랜덤화와 제약, 기능 커버리지, assertion, 인터페이스, 프로세스 간 통신, RTL 코딩 문법을 다룹니다. 주제 구성은 [ChipVerify SystemVerilog Tutorial](https://chipverify.com/tutorials/systemverilog)을 참고했으며 문제와 해설은 모두 한국어로 새로 작성했습니다.

## 기능

- 답안 즉시 채점과 해설
- 유형·난이도 필터
- 문제 무작위 섞기
- 오답만 다시 풀기
- 전체 번호 팔레트에서 원하는 문제로 즉시 이동
- 브라우저에 진도 자동 저장
- 모바일·키보드 접근성 지원

## 로컬 실행

```bash
npm install
npm run dev
```

## 검증

```bash
npm test
npm run build
```

## 배포

[https://woolearning.github.io/systemverilog-quiz/](https://woolearning.github.io/systemverilog-quiz/)

`main` 브랜치에 변경 사항이 반영되면 GitHub Actions가 테스트와 빌드를 실행한 뒤 GitHub Pages에 자동 배포합니다.
