const theoryQuestions = [
  {
    id: 'theory-01',
    type: 'theory',
    difficulty: 'easy',
    topic: '자료형',
    prompt: 'SystemVerilog에서 조합·순차 신호에 폭넓게 사용하는 4-state 변수형은 ____이다.',
    answer: 'logic',
    acceptedAnswers: [],
    explanation: '`logic`은 0, 1, X, Z를 표현하며 기존 Verilog의 `reg` 사용처 대부분을 대체한다.',
  },
  {
    id: 'theory-02',
    type: 'theory',
    difficulty: 'easy',
    topic: '절차 블록',
    prompt: '조합 논리를 표현할 때 권장되는 절차 블록은 ____이다.',
    answer: 'always_comb',
    acceptedAnswers: [],
    explanation: '`always_comb`은 감도 목록을 자동으로 구성하고 조합 논리 의도를 명확히 표현한다.',
  },
  {
    id: 'theory-03',
    type: 'theory',
    difficulty: 'easy',
    topic: '절차 블록',
    prompt: '플립플롭 기반 순차 논리를 표현할 때 권장되는 절차 블록은 ____이다.',
    answer: 'always_ff',
    acceptedAnswers: [],
    explanation: '`always_ff`는 한 변수가 여러 절차 블록에서 구동되는 실수를 도구가 찾기 쉽게 한다.',
  },
  {
    id: 'theory-04',
    type: 'theory',
    difficulty: 'easy',
    topic: '할당',
    prompt: '조합 논리 절차 블록에서는 일반적으로 ____ 할당을 사용한다.',
    answer: 'blocking',
    acceptedAnswers: ['블로킹', '='],
    explanation: 'Blocking 할당(`=`)은 문장 순서대로 즉시 반영되어 조합 논리 기술에 적합하다.',
  },
  {
    id: 'theory-05',
    type: 'theory',
    difficulty: 'easy',
    topic: '할당',
    prompt: '순차 논리 절차 블록에서는 일반적으로 ____ 할당을 사용한다.',
    answer: 'nonblocking',
    acceptedAnswers: ['논블로킹', '<='],
    explanation: 'Nonblocking 할당(`<=`)은 현재 값을 기준으로 RHS를 계산하고 NBA 영역에서 함께 갱신한다.',
  },
  {
    id: 'theory-06',
    type: 'theory',
    difficulty: 'easy',
    topic: '4-state',
    prompt: '`logic`이 표현할 수 있는 미정 값을 나타내는 기호는 ____이다.',
    answer: 'X',
    acceptedAnswers: ['x'],
    explanation: 'X는 unknown을 뜻한다. Z는 high-impedance를 뜻한다.',
  },
  {
    id: 'theory-07',
    type: 'theory',
    difficulty: 'easy',
    topic: '상수',
    prompt: '모듈 인스턴스마다 외부에서 값을 재정의할 수 있는 상수 선언 키워드는 ____이다.',
    answer: 'parameter',
    acceptedAnswers: [],
    explanation: '`parameter`는 인스턴스화 시 `#(...)`로 재정의할 수 있다.',
  },
  {
    id: 'theory-08',
    type: 'theory',
    difficulty: 'medium',
    topic: '상수',
    prompt: '모듈 외부에서 재정의할 수 없도록 내부 상수를 선언하는 키워드는 ____이다.',
    answer: 'localparam',
    acceptedAnswers: [],
    explanation: '`localparam`은 설계 내부에서만 결정되는 상수에 사용하며 인스턴스에서 덮어쓸 수 없다.',
  },
  {
    id: 'theory-09',
    type: 'theory',
    difficulty: 'medium',
    topic: '시스템 함수',
    prompt: '양의 정수 N을 표현하는 데 필요한 비트 수를 구할 때 자주 사용하는 시스템 함수는 ____이다.',
    answer: '$clog2',
    acceptedAnswers: ['$clog2()'],
    explanation: '`$clog2(N)`은 N의 밑이 2인 로그에 대한 올림값을 반환한다.',
  },
  {
    id: 'theory-10',
    type: 'theory',
    difficulty: 'easy',
    topic: '배열',
    prompt: '`logic [7:0] data;`에서 `[7:0]`처럼 변수명 ____에 선언하는 차원을 packed 차원이라 한다.',
    answer: '앞',
    acceptedAnswers: ['앞쪽', '이전', 'before'],
    explanation: 'Packed 차원은 변수명 앞에 오며 비트들이 하나의 벡터처럼 연속 배치된다.',
  },
  {
    id: 'theory-11',
    type: 'theory',
    difficulty: 'easy',
    topic: '배열',
    prompt: '`logic data [0:7];`에서 변수명 뒤의 `[0:7]`은 ____ 배열 차원이다.',
    answer: 'unpacked',
    acceptedAnswers: ['언팩드'],
    explanation: 'Unpacked 차원은 변수명 뒤에 오며 여러 개의 독립 원소를 만든다.',
  },
  {
    id: 'theory-12',
    type: 'theory',
    difficulty: 'easy',
    topic: '사용자 정의형',
    prompt: '이름 있는 상태 값들을 정의할 때 사용하는 키워드는 ____이다.',
    answer: 'enum',
    acceptedAnswers: ['typedef enum'],
    explanation: '`typedef enum logic ...` 형태는 FSM 상태의 의미와 폭을 명확히 표현한다.',
  },
  {
    id: 'theory-13',
    type: 'theory',
    difficulty: 'easy',
    topic: '분기',
    prompt: '`case` 문에서 어떤 항목과도 일치하지 않을 때 실행되는 분기는 ____이다.',
    answer: 'default',
    acceptedAnswers: [],
    explanation: '`default` 분기는 예기치 않은 값과 미포함 조건을 처리한다.',
  },
  {
    id: 'theory-14',
    type: 'theory',
    difficulty: 'medium',
    topic: '조합 논리',
    prompt: '조합 논리에서 어떤 경로에 출력 할당이 빠지면 의도치 않게 ____가 추론될 수 있다.',
    answer: 'latch',
    acceptedAnswers: ['래치'],
    explanation: '이전 값을 유지해야 하는 경로가 생기면 합성기는 level-sensitive latch를 만들 수 있다.',
  },
  {
    id: 'theory-15',
    type: 'theory',
    difficulty: 'easy',
    topic: '이벤트',
    prompt: '신호의 상승 에지를 나타내는 이벤트 키워드는 ____이다.',
    answer: 'posedge',
    acceptedAnswers: [],
    explanation: '`posedge`는 0에서 1로의 전이 등 상승 에지 이벤트를 표현한다.',
  },
  {
    id: 'theory-16',
    type: 'theory',
    difficulty: 'easy',
    topic: '리셋',
    prompt: 'Active-low 비동기 리셋의 활성 에지는 보통 `____ iRstN`으로 표현한다.',
    answer: 'negedge',
    acceptedAnswers: [],
    explanation: 'Active-low 리셋은 1에서 0으로 내려갈 때 활성화되므로 `negedge`를 사용한다.',
  },
  {
    id: 'theory-17',
    type: 'theory',
    difficulty: 'easy',
    topic: '연속 할당',
    prompt: 'net에 조합식을 연속적으로 구동하는 키워드는 ____이다.',
    answer: 'assign',
    acceptedAnswers: [],
    explanation: '`assign oY = iA & iB;`는 우변이 바뀔 때마다 좌변을 갱신하는 연속 할당이다.',
  },
  {
    id: 'theory-18',
    type: 'theory',
    difficulty: 'medium',
    topic: '함수',
    prompt: '0의 시뮬레이션 시간 안에 값을 계산해 하나의 반환값을 제공하는 서브루틴은 ____이다.',
    answer: 'function',
    acceptedAnswers: ['함수'],
    explanation: 'Function은 시간 제어를 포함하지 않으며 표현식 계산에 적합하다.',
  },
  {
    id: 'theory-19',
    type: 'theory',
    difficulty: 'medium',
    topic: '태스크',
    prompt: '시간 제어를 포함할 수 있고 여러 output/inout 인수를 가질 수 있는 서브루틴은 ____이다.',
    answer: 'task',
    acceptedAnswers: ['태스크'],
    explanation: 'Task는 `#`, `@` 같은 시간 제어와 여러 방향의 인수를 사용할 수 있다.',
  },
  {
    id: 'theory-20',
    type: 'theory',
    difficulty: 'medium',
    topic: '패키지',
    prompt: '패키지의 모든 공개 이름을 현재 스코프로 가져오는 표기는 `import pkg::____;`이다.',
    answer: '*',
    acceptedAnswers: ['*;'],
    explanation: '`import pkg::*;`는 해당 패키지의 이름들을 와일드카드로 가져온다.',
  },
  {
    id: 'theory-21',
    type: 'theory',
    difficulty: 'medium',
    topic: '인터페이스',
    prompt: '관련 신호와 동작을 하나로 묶어 모듈 연결을 단순화하는 구조는 ____이다.',
    answer: 'interface',
    acceptedAnswers: ['인터페이스'],
    explanation: 'Interface는 버스 신호, clocking block, task 등을 하나의 연결 단위로 묶는다.',
  },
  {
    id: 'theory-22',
    type: 'theory',
    difficulty: 'medium',
    topic: '인터페이스',
    prompt: '인터페이스 신호의 방향과 접근 집합을 정의하는 키워드는 ____이다.',
    answer: 'modport',
    acceptedAnswers: [],
    explanation: '`modport`는 동일 인터페이스를 보는 master, slave 등의 방향을 명확히 제한한다.',
  },
  {
    id: 'theory-23',
    type: 'theory',
    difficulty: 'medium',
    topic: '수명',
    prompt: '호출마다 별도의 지역 변수 저장 공간을 갖도록 하는 수명 키워드는 ____이다.',
    answer: 'automatic',
    acceptedAnswers: [],
    explanation: '`automatic` 서브루틴이나 변수는 재진입 호출마다 독립적인 저장 공간을 가진다.',
  },
  {
    id: 'theory-24',
    type: 'theory',
    difficulty: 'medium',
    topic: '수명',
    prompt: '호출 사이에도 값을 유지하는 변수 수명은 ____ 수명이다.',
    answer: 'static',
    acceptedAnswers: ['정적'],
    explanation: 'Static 수명의 변수는 하나의 저장 공간을 공유하고 시뮬레이션 동안 유지된다.',
  },
  {
    id: 'theory-25',
    type: 'theory',
    difficulty: 'medium',
    topic: '분기',
    prompt: '여러 `case` 항목이 동시에 일치하면 경고 의도를 나타내는 한정자는 ____이다.',
    answer: 'unique',
    acceptedAnswers: ['unique case'],
    explanation: '`unique case`는 최대 하나의 항목만 일치한다는 설계자의 의도를 도구에 전달한다.',
  },
  {
    id: 'theory-26',
    type: 'theory',
    difficulty: 'medium',
    topic: '분기',
    prompt: '조건의 평가 순서가 우선순위를 가진다는 의도를 나타내는 한정자는 ____이다.',
    answer: 'priority',
    acceptedAnswers: ['priority if', 'priority case'],
    explanation: '`priority if` 또는 `priority case`는 앞선 조건이 높은 우선순위를 가진다는 의도를 표현한다.',
  },
  {
    id: 'theory-27',
    type: 'theory',
    difficulty: 'easy',
    topic: '연산자',
    prompt: '표현식 `a`를 4번 반복해 연결하는 연산은 `{____{a}}`이다.',
    answer: '4',
    acceptedAnswers: ['4번'],
    explanation: '`{4{a}}`는 replication 연산자로 `a`를 네 번 이어 붙인다.',
  },
  {
    id: 'theory-28',
    type: 'theory',
    difficulty: 'easy',
    topic: '연산자',
    prompt: '벡터의 모든 비트에 AND를 적용해 1비트 결과를 만드는 reduction 연산자는 ____이다.',
    answer: '&',
    acceptedAnswers: ['reduction &'],
    explanation: '단항 `&vector`는 vector의 모든 비트를 AND하여 한 비트로 축약한다.',
  },
  {
    id: 'theory-29',
    type: 'theory',
    difficulty: 'medium',
    topic: '비교',
    prompt: 'X와 Z까지 비트 단위로 정확히 비교해 항상 0 또는 1을 내는 case equality 연산자는 ____이다.',
    answer: '===',
    acceptedAnswers: ['case equality'],
    explanation: '`===`는 X와 Z를 일반 값처럼 비교하므로 결과가 X가 되지 않는다.',
  },
  {
    id: 'theory-30',
    type: 'theory',
    difficulty: 'easy',
    topic: '부호',
    prompt: '벡터를 2의 보수 부호 있는 값으로 선언할 때 붙이는 키워드는 ____이다.',
    answer: 'signed',
    acceptedAnswers: [],
    explanation: '`logic signed [7:0] value;`처럼 선언하면 산술과 비교에서 부호가 고려된다.',
  },
  {
    id: 'theory-31',
    type: 'theory',
    difficulty: 'easy',
    topic: '클래스',
    prompt: 'SystemVerilog에서 객체를 생성할 때 호출하는 생성자 메서드의 이름은 ____이다.',
    answer: 'new',
    acceptedAnswers: ['new()'],
    explanation: '클래스 객체는 핸들을 선언한 뒤 `obj = new();`로 생성한다.',
  },
  {
    id: 'theory-32',
    type: 'theory',
    difficulty: 'medium',
    topic: '상속',
    prompt: '기존 클래스를 상속해 새 클래스를 선언할 때 사용하는 키워드는 ____이다.',
    answer: 'extends',
    explanation: '`class Child extends Parent;` 형태로 부모 클래스의 속성과 메서드를 상속한다.',
  },
  {
    id: 'theory-33',
    type: 'theory',
    difficulty: 'medium',
    topic: '다형성',
    prompt: '파생 클래스에서 재정의한 메서드가 기반 클래스 핸들을 통해 호출되게 하는 키워드는 ____이다.',
    answer: 'virtual',
    explanation: '기반 클래스 메서드를 `virtual`로 선언하면 런타임 객체 형식에 따라 재정의된 메서드가 호출된다.',
  },
  {
    id: 'theory-34',
    type: 'theory',
    difficulty: 'easy',
    topic: '랜덤화',
    prompt: '호출할 때마다 합법 범위에서 임의 값을 선택하는 클래스 속성 한정자는 ____이다.',
    answer: 'rand',
    explanation: '`rand` 속성은 객체의 `randomize()` 호출 시 제약을 만족하는 값으로 랜덤화된다.',
  },
  {
    id: 'theory-35',
    type: 'theory',
    difficulty: 'medium',
    topic: '랜덤화',
    prompt: '가능한 값을 한 주기 동안 중복 없이 순환하도록 랜덤화하는 한정자는 ____이다.',
    answer: 'randc',
    explanation: '`randc`는 random cyclic을 뜻하며 가능한 값을 모두 사용하기 전에는 같은 값을 반복하지 않는다.',
  },
  {
    id: 'theory-36',
    type: 'theory',
    difficulty: 'easy',
    topic: '제약',
    prompt: '랜덤 변수의 합법 값 범위를 선언하는 블록 키워드는 ____이다.',
    answer: 'constraint',
    explanation: '`constraint 이름 { 식; }` 형태로 랜덤화 솔버가 만족해야 할 조건을 선언한다.',
  },
  {
    id: 'theory-37',
    type: 'theory',
    difficulty: 'medium',
    topic: '기능 커버리지',
    prompt: '기능 커버리지 모델을 묶어 선언하는 키워드는 ____이다.',
    answer: 'covergroup',
    explanation: '`covergroup` 안에 coverpoint와 cross를 선언해 테스트가 기능 공간을 얼마나 탐색했는지 측정한다.',
  },
  {
    id: 'theory-38',
    type: 'theory',
    difficulty: 'easy',
    topic: 'Assertion',
    prompt: '조건이 참인지 즉시 검사하는 문장 키워드는 ____이다.',
    answer: 'assert',
    acceptedAnswers: ['assert()'],
    explanation: 'Immediate assertion은 `assert (조건)` 형태로 현재 시점의 조건을 검사한다.',
  },
  {
    id: 'theory-39',
    type: 'theory',
    difficulty: 'medium',
    topic: '프로세스 통신',
    prompt: '프로세스 사이에서 메시지를 FIFO 방식으로 전달하는 내장 클래스는 ____이다.',
    answer: 'mailbox',
    explanation: 'Mailbox는 `put`, `get`, `peek`, `try_get` 등을 제공하는 프로세스 간 통신 수단이다.',
  },
  {
    id: 'theory-40',
    type: 'theory',
    difficulty: 'medium',
    topic: '프로세스 동기화',
    prompt: '제한된 개수의 공유 자원 키를 관리하는 내장 클래스는 ____이다.',
    answer: 'semaphore',
    explanation: 'Semaphore는 `get`과 `put`으로 키를 획득·반납하여 공유 자원 접근을 제어한다.',
  },
  {
    id: 'theory-41',
    type: 'theory',
    difficulty: 'medium',
    topic: '클래스 핸들',
    prompt: '클래스 변수를 선언했지만 아직 객체를 생성하지 않은 핸들의 기본값은 ____이다.',
    answer: 'null',
    explanation: '클래스 변수는 객체 자체가 아니라 핸들이며 `new()` 전에는 `null`을 가진다.',
  },
  {
    id: 'theory-42',
    type: 'theory',
    difficulty: 'medium',
    topic: 'OOP',
    prompt: '현재 객체 자신의 속성이나 메서드를 명시적으로 가리키는 키워드는 ____이다.',
    answer: 'this',
    explanation: '`this`는 현재 클래스 인스턴스를 가리키며 인수와 멤버 이름이 같을 때 특히 유용하다.',
  },
  {
    id: 'theory-43',
    type: 'theory',
    difficulty: 'medium',
    topic: '상속',
    prompt: '파생 클래스에서 부모 클래스의 멤버나 생성자를 가리키는 키워드는 ____이다.',
    answer: 'super',
    explanation: '`super.new()`는 부모 생성자를 호출하고 `super.method()`는 부모 구현을 선택한다.',
  },
  {
    id: 'theory-44',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Parameterized class',
    prompt: '클래스의 자료형 또는 값 파라미터 목록은 클래스 이름 뒤의 ____ 구문에 선언한다.',
    answer: '#(...)',
    acceptedAnswers: ['#()', '#(parameter ...)'],
    explanation: '`class Box #(type T = int);`처럼 파라미터화하면 여러 자료형에 같은 클래스를 재사용할 수 있다.',
  },
  {
    id: 'theory-45',
    type: 'theory',
    difficulty: 'medium',
    topic: '객체 복사',
    prompt: '한 클래스 핸들을 다른 핸들에 대입해 같은 객체를 공유하는 복사를 ____ copy라고 한다.',
    answer: 'shallow',
    acceptedAnswers: ['얕은', 'shallow copy'],
    explanation: '핸들 대입은 새 객체를 만들지 않으므로 두 핸들이 동일 객체를 가리키는 얕은 복사다.',
  },
  {
    id: 'theory-46',
    type: 'theory',
    difficulty: 'medium',
    topic: '동적 캐스팅',
    prompt: '런타임 형식을 확인하며 안전하게 클래스 핸들을 변환하는 시스템 태스크는 ____이다.',
    answer: '$cast',
    acceptedAnswers: ['$cast()'],
    explanation: '`$cast(destination, source)`는 변환 성공 시 1, 실패 시 0을 반환한다.',
  },
  {
    id: 'theory-47',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Const',
    prompt: '초기화 뒤 값을 변경하지 못하게 하는 한정자는 ____이다.',
    answer: 'const',
    explanation: '`const`는 읽기 전용 의도를 나타내며 객체 핸들과 값에 적용되는 의미를 구분해야 한다.',
  },
  {
    id: 'theory-48',
    type: 'theory',
    difficulty: 'medium',
    topic: '랜덤화 콜백',
    prompt: '`randomize()`가 제약을 풀기 직전에 자동 호출하는 메서드는 ____이다.',
    answer: 'pre_randomize',
    acceptedAnswers: ['pre_randomize()'],
    explanation: '`pre_randomize()`는 랜덤화 전 설정이나 rand_mode 조정에 사용한다.',
  },
  {
    id: 'theory-49',
    type: 'theory',
    difficulty: 'medium',
    topic: '랜덤화 콜백',
    prompt: '랜덤화가 성공해 값이 정해진 뒤 자동 호출되는 메서드는 ____이다.',
    answer: 'post_randomize',
    acceptedAnswers: ['post_randomize()'],
    explanation: '`post_randomize()`는 생성된 값을 후처리하거나 파생 필드를 계산할 때 사용한다.',
  },
  {
    id: 'theory-50',
    type: 'theory',
    difficulty: 'medium',
    topic: '랜덤화 제어',
    prompt: '특정 rand 변수의 랜덤화를 켜거나 끄는 내장 메서드는 ____이다.',
    answer: 'rand_mode',
    acceptedAnswers: ['rand_mode()'],
    explanation: '`variable.rand_mode(0)`은 해당 변수의 랜덤화를 끄고 인수 1은 다시 켠다.',
  },
  {
    id: 'theory-51',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Inline constraint',
    prompt: '객체의 `randomize()` 호출 지점에 추가 제약을 붙이는 키워드는 ____이다.',
    answer: 'with',
    explanation: '`obj.randomize() with { ... };`는 클래스 제약과 함께 적용되는 inline constraint다.',
  },
  {
    id: 'theory-52',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Implication constraint',
    prompt: '제약식에서 조건이 참일 때만 우변 조건을 적용하는 implication 연산자는 ____이다.',
    answer: '->',
    explanation: '`mode == READ -> addr < 16;`은 앞 조건이 참일 때만 주소 제약을 적용한다.',
  },
  {
    id: 'theory-53',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Constraint ordering',
    prompt: '제약 해의 분포를 조정하기 위해 변수 풀이 순서를 지정하는 구문은 `____ before`이다.',
    answer: 'solve',
    acceptedAnswers: ['solve ... before ...'],
    explanation: '`solve a before b;`는 a를 먼저 선택한 뒤 b를 풀도록 하며 합법 해 집합 자체는 바꾸지 않는다.',
  },
  {
    id: 'theory-54',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Soft constraint',
    prompt: 'Inline 제약 등 더 강한 제약과 충돌하면 무시될 수 있는 기본 제약 키워드는 ____이다.',
    answer: 'soft',
    explanation: '`soft` 제약은 기본 선호값을 주되 더 구체적인 제약이 쉽게 재정의할 수 있게 한다.',
  },
  {
    id: 'theory-55',
    type: 'theory',
    difficulty: 'medium',
    topic: '제약 제어',
    prompt: '이름 있는 constraint block을 실행 중 켜거나 끄는 메서드는 ____이다.',
    answer: 'constraint_mode',
    acceptedAnswers: ['constraint_mode()'],
    explanation: '`constraint_name.constraint_mode(0)`은 해당 제약을 비활성화한다.',
  },
  {
    id: 'theory-56',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Coverage bins',
    prompt: 'Coverpoint가 관찰할 값이나 범위를 그룹으로 정의하는 키워드는 ____이다.',
    answer: 'bins',
    explanation: '`bins low = {[0:3]};`처럼 bins를 선언해 의미 있는 값 구간별 적중 횟수를 측정한다.',
  },
  {
    id: 'theory-57',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Cross coverage',
    prompt: '두 개 이상의 coverpoint 조합을 측정하는 커버리지 키워드는 ____이다.',
    answer: 'cross',
    explanation: 'Cross coverage는 각 항목을 따로 보지 않고 값 조합이 실제로 발생했는지 확인한다.',
  },
  {
    id: 'theory-58',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Concurrent assertion',
    prompt: '여러 클럭 사이클에 걸친 동작 규칙을 선언하는 assertion의 핵심 블록 키워드는 ____이다.',
    answer: 'property',
    acceptedAnswers: ['property/endproperty'],
    explanation: 'Concurrent assertion은 보통 `property ... endproperty`로 시간 관계를 정의한 뒤 assert한다.',
  },
  {
    id: 'theory-59',
    type: 'theory',
    difficulty: 'medium',
    topic: 'SVA sampled function',
    prompt: '샘플링한 신호가 0에서 1로 상승했는지 검사하는 SVA 함수는 ____이다.',
    answer: '$rose',
    acceptedAnswers: ['$rose()'],
    explanation: '`$rose(signal)`은 이전 샘플과 비교해 현재 샘플에서 상승이 발생했는지 검사한다.',
  },
  {
    id: 'theory-60',
    type: 'theory',
    difficulty: 'medium',
    topic: 'Clocking block',
    prompt: '테스트벤치의 신호 샘플링·구동 시점과 skew를 묶어 정의하는 블록은 ____이다.',
    answer: 'clocking block',
    acceptedAnswers: ['clocking'],
    explanation: 'Clocking block은 DUT와 테스트벤치 사이의 경합을 줄이고 입력·출력 타이밍을 명확히 한다.',
  },
]

const codeQuestions = [
  {
    id: 'code-01',
    type: 'code',
    difficulty: 'easy',
    topic: '모듈',
    prompt: '빈칸에 들어갈 모듈 선언 키워드를 쓰세요.',
    code: `
____ adder (
  input  logic iA,
  input  logic iB,
  output logic oSum
);
endmodule`,
    answer: 'module',
    explanation: 'SystemVerilog 설계 단위는 `module 이름 (...);`으로 시작한다.',
  },
  {
    id: 'code-02',
    type: 'code',
    difficulty: 'easy',
    topic: '포트',
    prompt: '4비트 입력 포트를 완성하세요.',
    code: `
module top (
  ____ logic [3:0] iData,
  output logic [3:0] oData
);`,
    answer: 'input',
    explanation: '모듈로 들어오는 포트 방향은 `input`이다.',
  },
  {
    id: 'code-03',
    type: 'code',
    difficulty: 'easy',
    topic: '포트',
    prompt: '1비트 출력 포트를 완성하세요.',
    code: `
module top (
  input  logic iEn,
  ____ logic oValid
);`,
    answer: 'output',
    explanation: '모듈에서 외부로 나가는 포트 방향은 `output`이다.',
  },
  {
    id: 'code-04',
    type: 'code',
    difficulty: 'easy',
    topic: '연속 할당',
    prompt: 'AND 조합 논리를 연속 할당으로 완성하세요.',
    code: `
logic oY;
____ oY = iA & iB;`,
    answer: 'assign',
    explanation: '연속 할당은 `assign` 키워드로 net 또는 신호를 계속 구동한다.',
  },
  {
    id: 'code-05',
    type: 'code',
    difficulty: 'easy',
    topic: '조합 논리',
    prompt: '감도 목록이 자동 구성되는 조합 논리 블록을 완성하세요.',
    code: `
____ begin
  oY = iSel ? iA : iB;
end`,
    answer: 'always_comb',
    explanation: '`always_comb`은 읽는 신호를 바탕으로 감도 목록을 자동 구성한다.',
  },
  {
    id: 'code-06',
    type: 'code',
    difficulty: 'easy',
    topic: '순차 논리',
    prompt: '상승 에지 플립플롭 블록의 키워드를 완성하세요.',
    code: `
____ @(posedge iClk) begin
  oQ <= iD;
end`,
    answer: 'always_ff',
    explanation: '플립플롭 의도를 나타내는 SystemVerilog 전용 블록은 `always_ff`이다.',
  },
  {
    id: 'code-07',
    type: 'code',
    difficulty: 'easy',
    topic: '할당',
    prompt: '순차 논리에 맞는 할당 연산자를 쓰세요.',
    code: `
always_ff @(posedge iClk) begin
  oQ ____ iD;
end`,
    answer: '<=',
    explanation: '클럭 기반 순차 논리에는 nonblocking 할당 `<=`를 사용한다.',
  },
  {
    id: 'code-08',
    type: 'code',
    difficulty: 'easy',
    topic: '할당',
    prompt: '조합 논리에 맞는 할당 연산자를 쓰세요.',
    code: `
always_comb begin
  oY ____ iA | iB;
end`,
    answer: '=',
    explanation: '조합 논리 절차 블록에서는 blocking 할당 `=`을 사용한다.',
  },
  {
    id: 'code-09',
    type: 'code',
    difficulty: 'easy',
    topic: '리셋',
    prompt: 'Active-low 리셋 조건식을 완성하세요.',
    code: `
always_ff @(posedge iClk or negedge iRstN) begin
  if (____)
    oQ <= '0;
end`,
    answer: '!iRstN',
    acceptedAnswers: ['iRstN == 0', 'iRstN === 1\'b0', '~iRstN'],
    explanation: 'Active-low 리셋은 신호가 0일 때 활성화되므로 `!iRstN`으로 검사한다.',
  },
  {
    id: 'code-10',
    type: 'code',
    difficulty: 'easy',
    topic: '조건문',
    prompt: '리셋이 아닐 때 데이터를 저장하는 분기 키워드를 쓰세요.',
    code: `
if (!iRstN)
  oQ <= '0;
____
  oQ <= iD;`,
    answer: 'else',
    explanation: '`else`는 앞선 `if` 조건이 거짓일 때 실행된다.',
  },
  {
    id: 'code-11',
    type: 'code',
    difficulty: 'easy',
    topic: '분기',
    prompt: '선택 신호에 따른 다중 분기 키워드를 쓰세요.',
    code: `
____ (iSel)
  2'd0: oY = iA;
  2'd1: oY = iB;
  default: oY = '0;
endcase`,
    answer: 'case',
    explanation: '`case (표현식)`은 값에 따른 다중 분기를 표현한다.',
  },
  {
    id: 'code-12',
    type: 'code',
    difficulty: 'easy',
    topic: '분기',
    prompt: '일치하는 case 항목이 없을 때의 분기를 완성하세요.',
    code: `
case (iSel)
  1'b0: oY = iA;
  1'b1: oY = iB;
  ____: oY = '0;
endcase`,
    answer: 'default',
    explanation: '`default`는 명시된 값 이외의 경우를 처리한다.',
  },
  {
    id: 'code-13',
    type: 'code',
    difficulty: 'easy',
    topic: '분기',
    prompt: 'case 문을 닫는 키워드를 쓰세요.',
    code: `
case (iMode)
  IDLE: oBusy = 1'b0;
  RUN:  oBusy = 1'b1;
  default: oBusy = 1'b0;
____`,
    answer: 'endcase',
    explanation: '`case` 블록은 `endcase`로 끝난다.',
  },
  {
    id: 'code-14',
    type: 'code',
    difficulty: 'medium',
    topic: '반복문',
    prompt: '8개 비트를 복사하도록 반복문의 초기식에서 빈칸을 채우세요.',
    code: `
always_comb begin
  for (int i = ____; i < 8; i++)
    oData[i] = iData[i];
end`,
    answer: '0',
    explanation: '인덱스 0부터 7까지 순회하려면 초기값은 0이다.',
  },
  {
    id: 'code-15',
    type: 'code',
    difficulty: 'medium',
    topic: '상수',
    prompt: '외부에서 덮어쓸 수 없는 내부 상수 선언을 완성하세요.',
    code: `
____ int ADDR_WIDTH = $clog2(DEPTH);
logic [ADDR_WIDTH-1:0] rAddr;`,
    answer: 'localparam',
    explanation: '파생된 내부 상수는 일반적으로 `localparam`으로 선언한다.',
  },
  {
    id: 'code-16',
    type: 'code',
    difficulty: 'medium',
    topic: 'FSM',
    prompt: '상태 이름을 새 자료형으로 만드는 첫 키워드를 쓰세요.',
    code: `
____ enum logic [1:0] {
  IDLE, LOAD, RUN, DONE
} state_t;`,
    answer: 'typedef',
    acceptedAnswers: ['typedef enum', 'typedef enum logic [1:0]'],
    explanation: '전체 선언은 `typedef enum logic [1:0] ... state_t;` 형태다.',
  },
  {
    id: 'code-17',
    type: 'code',
    difficulty: 'easy',
    topic: '벡터',
    prompt: '8비트 logic 벡터가 되도록 범위를 쓰세요.',
    code: `
logic ____ rData;`,
    answer: '[7:0]',
    explanation: '하강 범위 `[7:0]`은 총 8개의 비트를 만든다.',
  },
  {
    id: 'code-18',
    type: 'code',
    difficulty: 'medium',
    topic: '배열',
    prompt: '16개의 8비트 원소를 갖도록 unpacked 차원을 쓰세요.',
    code: `
logic [7:0] mem ____;`,
    answer: '[0:15]',
    acceptedAnswers: ['[15:0]'],
    explanation: '변수명 뒤의 `[0:15]`는 16개 원소를 갖는 unpacked 배열 차원이다.',
  },
  {
    id: 'code-19',
    type: 'code',
    difficulty: 'medium',
    topic: '함수',
    prompt: '재진입 가능한 함수 선언의 빈칸을 채우세요.',
    code: `
function ____ logic [7:0] add8(
  input logic [7:0] a,
  input logic [7:0] b
);
  return a + b;
endfunction`,
    answer: 'automatic',
    explanation: '`function automatic`은 호출마다 독립적인 지역 저장 공간을 만든다.',
  },
  {
    id: 'code-20',
    type: 'code',
    difficulty: 'medium',
    topic: '함수',
    prompt: '함수 이름에 값을 대입해 반환하도록 빈칸을 채우세요.',
    code: `
function automatic logic [7:0] add8(
  input logic [7:0] a,
  input logic [7:0] b
);
  ____ = a + b;
endfunction`,
    answer: 'add8',
    acceptedAnswers: ['return'],
    explanation: 'SystemVerilog 함수는 함수 이름에 대입하거나 `return 표현식;`으로 값을 반환할 수 있다.',
  },
  {
    id: 'code-21',
    type: 'code',
    difficulty: 'medium',
    topic: '태스크',
    prompt: '재진입 가능한 태스크 선언을 완성하세요.',
    code: `
____ automatic drive_bit(input logic value);
  @(posedge iClk);
  iData <= value;
endtask`,
    answer: 'task',
    acceptedAnswers: ['task automatic'],
    explanation: '태스크 선언은 `task automatic 이름(...);`으로 시작한다.',
  },
  {
    id: 'code-22',
    type: 'code',
    difficulty: 'medium',
    topic: '패키지',
    prompt: '상수와 형식을 묶는 선언 단위를 완성하세요.',
    code: `
____ math_pkg;
  parameter int WIDTH = 8;
endpackage`,
    answer: 'package',
    explanation: '패키지는 `package 이름;`으로 시작하고 `endpackage`로 끝난다.',
  },
  {
    id: 'code-23',
    type: 'code',
    difficulty: 'medium',
    topic: '패키지',
    prompt: 'math_pkg의 모든 이름을 가져오도록 빈칸을 채우세요.',
    code: `
import math_pkg::____;
logic [WIDTH-1:0] rData;`,
    answer: '*',
    acceptedAnswers: ['*;'],
    explanation: '`pkg::*`는 패키지의 모든 공개 이름을 현재 스코프로 가져온다.',
  },
  {
    id: 'code-24',
    type: 'code',
    difficulty: 'medium',
    topic: '인터페이스',
    prompt: '버스 신호를 묶는 선언 키워드를 쓰세요.',
    code: `
____ simple_bus(input logic iClk);
  logic valid;
  logic ready;
  logic [7:0] data;
endinterface`,
    answer: 'interface',
    explanation: 'Interface는 관련 신호와 동작을 하나의 연결 객체로 묶는다.',
  },
  {
    id: 'code-25',
    type: 'code',
    difficulty: 'medium',
    topic: '인터페이스',
    prompt: 'master가 보는 신호 방향 묶음을 선언하는 키워드를 쓰세요.',
    code: `
interface simple_bus;
  logic valid, ready;
  ____ master(output valid, input ready);
endinterface`,
    answer: 'modport',
    explanation: '`modport`는 인터페이스 사용자별 신호 방향을 정의한다.',
  },
  {
    id: 'code-26',
    type: 'code',
    difficulty: 'medium',
    topic: '파라미터',
    prompt: 'DEPTH개 주소에 필요한 최소 비트 수를 계산하는 식을 쓰세요.',
    code: `
parameter int DEPTH = 16;
localparam int ADDR_WIDTH = ____;
logic [ADDR_WIDTH-1:0] rAddr;`,
    answer: '$clog2(DEPTH)',
    acceptedAnswers: ['$clog2 (DEPTH)'],
    explanation: '`$clog2(DEPTH)`은 DEPTH개 항목을 인덱싱할 주소 폭을 계산할 때 사용한다.',
  },
  {
    id: 'code-27',
    type: 'code',
    difficulty: 'easy',
    topic: '연결',
    prompt: '두 4비트 벡터를 이어 8비트 벡터를 만드는 식을 쓰세요.',
    code: `
logic [3:0] iHigh, iLow;
logic [7:0] oWord;
assign oWord = ____;`,
    answer: '{iHigh, iLow}',
    acceptedAnswers: ['{iHigh,iLow}'],
    explanation: 'Concatenation `{iHigh, iLow}`는 iHigh를 상위 4비트, iLow를 하위 4비트에 둔다.',
  },
  {
    id: 'code-28',
    type: 'code',
    difficulty: 'easy',
    topic: '반복 연결',
    prompt: 'iBit를 8번 반복해 벡터를 채우는 식을 쓰세요.',
    code: `
logic iBit;
logic [7:0] oMask;
assign oMask = ____;`,
    answer: '{8{iBit}}',
    acceptedAnswers: ['{8 {iBit}}'],
    explanation: 'Replication 연산 `{8{iBit}}`는 iBit를 여덟 번 연결한다.',
  },
  {
    id: 'code-29',
    type: 'code',
    difficulty: 'easy',
    topic: '조건 연산자',
    prompt: 'iSel에 따라 두 입력 중 하나를 고르는 연산자를 쓰세요.',
    code: `
assign oY = iSel ____ iA : iB;`,
    answer: '?',
    explanation: '조건 연산자는 `조건 ? 참일_때 : 거짓일_때` 형태다.',
  },
  {
    id: 'code-30',
    type: 'code',
    difficulty: 'medium',
    topic: '집합 검사',
    prompt: 'opcode가 세 값 중 하나인지 검사하는 연산자를 쓰세요.',
    code: `
if (opcode ____ {3'h1, 3'h3, 3'h5})
  oValid = 1'b1;`,
    answer: 'inside',
    explanation: '`inside { ... }`는 좌변 값이 지정 집합 또는 범위에 속하는지 검사한다.',
  },
  {
    id: 'code-31',
    type: 'code',
    difficulty: 'easy',
    topic: 'Queue',
    prompt: 'Queue의 맨 뒤에 값을 추가하는 메서드를 쓰세요.',
    code: `
int q[$];
initial begin
  q.____(10);
end`,
    answer: 'push_back',
    acceptedAnswers: ['push_back()'],
    explanation: '`push_back(value)`는 queue의 마지막 위치에 원소를 추가한다.',
  },
  {
    id: 'code-32',
    type: 'code',
    difficulty: 'medium',
    topic: '동적 배열',
    prompt: '동적 배열에 8개 원소를 할당하도록 빈칸을 채우세요.',
    code: `
int data[];
initial begin
  data = ____;
end`,
    answer: 'new[8]',
    acceptedAnswers: ['new [8]'],
    explanation: '동적 배열은 `new[크기]`로 런타임에 저장 공간을 할당한다.',
  },
  {
    id: 'code-33',
    type: 'code',
    difficulty: 'medium',
    topic: '연관 배열',
    prompt: '키가 존재하는지 확인하는 메서드를 쓰세요.',
    code: `
int score[string];
if (score.____("kim"))
  $display("%0d", score["kim"]);`,
    answer: 'exists',
    acceptedAnswers: ['exists()'],
    explanation: '`exists(key)`는 연관 배열에 해당 인덱스가 있으면 1을 반환한다.',
  },
  {
    id: 'code-34',
    type: 'code',
    difficulty: 'easy',
    topic: '배열 반복',
    prompt: '배열의 모든 유효 인덱스를 순회하는 키워드를 쓰세요.',
    code: `
int values[4] = '{1, 2, 3, 4};
____ (values[i])
  $display("%0d", values[i]);`,
    answer: 'foreach',
    explanation: '`foreach (array[index])`는 배열의 실제 인덱스 범위를 따라 순회한다.',
  },
  {
    id: 'code-35',
    type: 'code',
    difficulty: 'easy',
    topic: '클래스',
    prompt: 'Packet 객체 형식을 선언하는 키워드를 쓰세요.',
    code: `
____ Packet;
  int data;
endclass`,
    answer: 'class',
    explanation: '객체 지향 형식은 `class 이름; ... endclass`로 선언한다.',
  },
  {
    id: 'code-36',
    type: 'code',
    difficulty: 'medium',
    topic: '상속',
    prompt: 'BasePacket을 상속하도록 빈칸을 채우세요.',
    code: `
class ErrorPacket ____ BasePacket;
  bit error;
endclass`,
    answer: 'extends',
    explanation: '`extends` 뒤에 부모 클래스 이름을 써서 상속 관계를 만든다.',
  },
  {
    id: 'code-37',
    type: 'code',
    difficulty: 'easy',
    topic: '랜덤화',
    prompt: 'data가 `randomize()` 대상이 되도록 한정자를 쓰세요.',
    code: `
class Packet;
  ____ bit [7:0] data;
endclass`,
    answer: 'rand',
    acceptedAnswers: ['randc'],
    explanation: '`rand` 또는 순환 랜덤화가 필요한 경우 `randc`로 속성을 선언한다.',
  },
  {
    id: 'code-38',
    type: 'code',
    difficulty: 'medium',
    topic: '제약',
    prompt: 'addr가 16부터 31 사이에 있도록 집합 검사 연산자를 쓰세요.',
    code: `
class Packet;
  rand bit [7:0] addr;
  constraint c_addr {
    addr ____ {[16:31]};
  }
endclass`,
    answer: 'inside',
    explanation: '`inside {[16:31]}`는 양 끝을 포함하는 값 범위 제약이다.',
  },
  {
    id: 'code-39',
    type: 'code',
    difficulty: 'medium',
    topic: '기능 커버리지',
    prompt: 'opcode 값을 직접 측정하는 커버리지 항목 키워드를 쓰세요.',
    code: `
covergroup cg_opcode;
  cp_opcode: ____ opcode;
endgroup`,
    answer: 'coverpoint',
    explanation: '`coverpoint 표현식`은 해당 표현식이 관찰한 값의 bins를 측정한다.',
  },
  {
    id: 'code-40',
    type: 'code',
    difficulty: 'easy',
    topic: 'Assertion',
    prompt: 'ready가 1인지 즉시 검사하는 키워드를 쓰세요.',
    code: `
initial begin
  ready = 1'b1;
  ____ (ready) else $error("not ready");
end`,
    answer: 'assert',
    explanation: '`assert (조건) else ...`는 현재 시점에서 조건을 즉시 검사한다.',
  },
  {
    id: 'code-41',
    type: 'code',
    difficulty: 'medium',
    topic: 'this',
    prompt: '생성자 인수와 클래스 멤버를 구분하도록 빈칸을 채우세요.',
    code: `
class Packet;
  int data;
  function new(int data);
    ____.data = data;
  endfunction
endclass`,
    answer: 'this',
    explanation: '`this.data`는 현재 객체의 멤버이고 오른쪽 data는 생성자 인수다.',
  },
  {
    id: 'code-42',
    type: 'code',
    difficulty: 'medium',
    topic: 'super',
    prompt: '파생 클래스 생성자에서 부모 생성자를 호출하도록 빈칸을 채우세요.',
    code: `
class Child extends Parent;
  function new(int value);
    ____.new(value);
  endfunction
endclass`,
    answer: 'super',
    explanation: '`super.new(...)`는 부모 클래스의 생성자를 명시적으로 호출한다.',
  },
  {
    id: 'code-43',
    type: 'code',
    difficulty: 'medium',
    topic: 'Parameterized class',
    prompt: '자료형 파라미터 T를 받도록 빈칸을 채우세요.',
    code: `
class Box ____;
  T value;
endclass`,
    answer: '#(type T = int)',
    acceptedAnswers: ['#(type T)', '#(type T=int)'],
    explanation: '클래스 파라미터 목록에서도 `#(...)`를 사용하며 `type`으로 자료형을 받는다.',
  },
  {
    id: 'code-44',
    type: 'code',
    difficulty: 'medium',
    topic: 'Static member',
    prompt: '모든 객체가 하나의 count를 공유하도록 한정자를 쓰세요.',
    code: `
class Packet;
  ____ int count = 0;
endclass`,
    answer: 'static',
    explanation: 'Static 클래스 멤버는 인스턴스마다 복제되지 않고 클래스 전체에서 하나를 공유한다.',
  },
  {
    id: 'code-45',
    type: 'code',
    difficulty: 'medium',
    topic: '동적 캐스팅',
    prompt: 'base 핸들을 Child 핸들로 안전하게 변환하는 시스템 태스크를 쓰세요.',
    code: `
Base base;
Child child;
if (____(child, base))
  $display("cast success");`,
    answer: '$cast',
    acceptedAnswers: ['$cast()'],
    explanation: '`$cast(child, base)`는 실제 객체 형식이 호환되는지 런타임에 확인한다.',
  },
  {
    id: 'code-46',
    type: 'code',
    difficulty: 'medium',
    topic: '랜덤화 제어',
    prompt: 'data 변수의 랜덤화를 끄는 메서드 이름을 쓰세요.',
    code: `
Packet p = new();
initial begin
  p.data.____(0);
end`,
    answer: 'rand_mode',
    acceptedAnswers: ['rand_mode()'],
    explanation: '`rand_mode(0)`은 해당 rand/randc 변수의 랜덤화를 비활성화한다.',
  },
  {
    id: 'code-47',
    type: 'code',
    difficulty: 'medium',
    topic: '랜덤화 콜백',
    prompt: '랜덤화 직전에 자동 실행되는 함수 이름을 쓰세요.',
    code: `
class Packet;
  rand bit [7:0] data;
  function void ____();
    data.rand_mode(0);
  endfunction
endclass`,
    answer: 'pre_randomize',
    explanation: '`pre_randomize()`는 제약 풀이 전에 호출된다.',
  },
  {
    id: 'code-48',
    type: 'code',
    difficulty: 'medium',
    topic: 'Inline constraint',
    prompt: '호출 지점에서 addr 값을 추가로 제한하는 키워드를 쓰세요.',
    code: `
Packet p = new();
initial begin
  p.randomize() ____ { addr == 8'h10; };
end`,
    answer: 'with',
    explanation: '`randomize() with { ... }`는 객체의 기존 제약에 일회성 제약을 추가한다.',
  },
  {
    id: 'code-49',
    type: 'code',
    difficulty: 'medium',
    topic: 'Implication constraint',
    prompt: 'read가 참일 때만 addr 범위를 제한하는 연산자를 쓰세요.',
    code: `
constraint c_read {
  read ____ addr inside {[0:15]};
}`,
    answer: '->',
    explanation: 'Implication 제약은 `조건 -> 결과_제약` 형태다.',
  },
  {
    id: 'code-50',
    type: 'code',
    difficulty: 'medium',
    topic: 'Constraint ordering',
    prompt: 'mode를 먼저 풀도록 시작 키워드를 쓰세요.',
    code: `
constraint c_order {
  ____ mode before length;
}`,
    answer: 'solve',
    explanation: '`solve mode before length;`는 랜덤 분포에 영향을 주는 풀이 순서를 지정한다.',
  },
  {
    id: 'code-51',
    type: 'code',
    difficulty: 'medium',
    topic: 'Soft constraint',
    prompt: '기본값 성격의 제약이 되도록 한정자를 쓰세요.',
    code: `
constraint c_default {
  ____ addr == 8'h00;
}`,
    answer: 'soft',
    explanation: '`soft` 제약은 더 강한 inline 또는 상속 제약과 충돌할 때 양보한다.',
  },
  {
    id: 'code-52',
    type: 'code',
    difficulty: 'medium',
    topic: 'Coverage bins',
    prompt: '0~3을 low라는 하나의 bin으로 정의하는 키워드를 쓰세요.',
    code: `
covergroup cg;
  cp: coverpoint mode {
    ____ low = {[0:3]};
  }
endgroup`,
    answer: 'bins',
    explanation: '`bins 이름 = 값_집합;`으로 coverpoint의 명시적 bin을 만든다.',
  },
  {
    id: 'code-53',
    type: 'code',
    difficulty: 'medium',
    topic: 'Cross coverage',
    prompt: '두 coverpoint의 조합 커버리지를 정의하는 키워드를 쓰세요.',
    code: `
covergroup cg;
  cp_mode: coverpoint mode;
  cp_len:  coverpoint length;
  mode_x_len: ____ cp_mode, cp_len;
endgroup`,
    answer: 'cross',
    explanation: '`cross cp_mode, cp_len;`은 두 coverpoint bin의 조합을 측정한다.',
  },
  {
    id: 'code-54',
    type: 'code',
    difficulty: 'medium',
    topic: 'Concurrent assertion',
    prompt: '시간 관계를 이름 있는 검증 규칙으로 선언하는 키워드를 쓰세요.',
    code: `
____ p_req_ack;
  @(posedge iClk) iReq |-> ##1 iAck;
endproperty`,
    answer: 'property',
    explanation: 'Concurrent assertion의 규칙은 `property`와 `endproperty` 사이에 기술한다.',
  },
  {
    id: 'code-55',
    type: 'code',
    difficulty: 'medium',
    topic: 'SVA implication',
    prompt: '요청이 참이면 같은 샘플 시점부터 결과를 검사하는 overlapped implication 연산자를 쓰세요.',
    code: `
property p_valid_ready;
  @(posedge iClk) iValid ____ iReady;
endproperty`,
    answer: '|->',
    explanation: '`|->`는 overlapped implication이며 선행식의 종료 시점부터 후행식을 검사한다.',
  },
  {
    id: 'code-56',
    type: 'code',
    difficulty: 'medium',
    topic: 'Clocking block',
    prompt: '테스트벤치 신호의 샘플·구동 시점을 묶는 블록 키워드를 쓰세요.',
    code: `
____ cb @(posedge iClk);
  default input #1step output #0;
  input oReady;
  output iValid;
endclocking`,
    answer: 'clocking',
    explanation: '`clocking 이름 @(이벤트);`로 시작해 input/output skew를 정의한다.',
  },
  {
    id: 'code-57',
    type: 'code',
    difficulty: 'medium',
    topic: 'Threads',
    prompt: '병렬 작업 중 하나가 끝나면 다음 문장으로 진행하도록 종료 키워드를 쓰세요.',
    code: `
fork
  #5 task_a();
  #9 task_b();
____`,
    answer: 'join_any',
    explanation: '`join_any`는 fork 안의 자식 프로세스 중 하나라도 끝나면 부모가 계속 진행한다.',
  },
  {
    id: 'code-58',
    type: 'code',
    difficulty: 'medium',
    topic: 'Threads',
    prompt: '자식 프로세스를 시작만 하고 부모가 즉시 진행하도록 종료 키워드를 쓰세요.',
    code: `
fork
  monitor();
  drive();
____
$display("parent continues");`,
    answer: 'join_none',
    explanation: '`join_none`은 자식 완료를 기다리지 않고 부모 프로세스를 즉시 계속한다.',
  },
  {
    id: 'code-59',
    type: 'code',
    difficulty: 'medium',
    topic: 'Event',
    prompt: '이름 있는 이벤트 done을 발생시키는 연산자를 쓰세요.',
    code: `
event done;
initial begin
  #10 ____ done;
end`,
    answer: '->',
    explanation: '`-> event_name;`은 named event를 trigger한다.',
  },
  {
    id: 'code-60',
    type: 'code',
    difficulty: 'medium',
    topic: 'File I/O',
    prompt: '텍스트 파일을 쓰기 모드로 열 때 사용하는 시스템 함수를 쓰세요.',
    code: `
int fd;
initial begin
  fd = ____("result.txt", "w");
end`,
    answer: '$fopen',
    acceptedAnswers: ['$fopen()'],
    explanation: '`$fopen(path, mode)`은 파일 descriptor를 반환하며 실패 시 0을 반환한다.',
  },
]

const outputQuestions = [
  {
    id: 'output-01',
    type: 'output',
    difficulty: 'easy',
    topic: '비트 연산',
    prompt: 'oY의 2진수 값은?',
    code: `
logic [3:0] oY;
initial begin
  oY = 4'b1010 & 4'b1100;
  $display("%b", oY);
end`,
    answer: '1000',
    acceptedAnswers: ['4\'b1000'],
    explanation: '각 비트를 AND하면 1010 & 1100 = 1000이다.',
  },
  {
    id: 'output-02',
    type: 'output',
    difficulty: 'easy',
    topic: '논리 연산',
    prompt: '표시되는 값은?',
    code: `
logic oY;
initial begin
  oY = !4'b0000;
  $display("%b", oY);
end`,
    answer: '1',
    acceptedAnswers: ['1\'b1'],
    explanation: '0인 벡터는 논리적으로 거짓이며 논리 NOT 결과는 1이다.',
  },
  {
    id: 'output-03',
    type: 'output',
    difficulty: 'easy',
    topic: '산술',
    prompt: '10진수로 표시되는 값은?',
    code: `
logic [4:0] sum;
initial begin
  sum = 4'd7 + 4'd3;
  $display("%0d", sum);
end`,
    answer: '10',
    explanation: '7 + 3은 10이고 5비트 sum에 손실 없이 저장된다.',
  },
  {
    id: 'output-04',
    type: 'output',
    difficulty: 'medium',
    topic: '폭과 잘림',
    prompt: '10진수로 표시되는 값은?',
    code: `
logic [3:0] value;
initial begin
  value = 5'd19;
  $display("%0d", value);
end`,
    answer: '3',
    explanation: '19는 5\'b10011이다. 4비트 변수에는 하위 0011만 남아 3이 된다.',
  },
  {
    id: 'output-05',
    type: 'output',
    difficulty: 'easy',
    topic: '연결',
    prompt: '2진수로 표시되는 값은?',
    code: `
logic [3:0] value;
initial begin
  value = {2'b10, 2'b01};
  $display("%b", value);
end`,
    answer: '1001',
    acceptedAnswers: ['4\'b1001'],
    explanation: '두 벡터를 왼쪽부터 이어 붙이면 10_01, 즉 1001이다.',
  },
  {
    id: 'output-06',
    type: 'output',
    difficulty: 'easy',
    topic: '반복 연결',
    prompt: '2진수로 표시되는 값은?',
    code: `
logic [5:0] value;
initial begin
  value = {3{2'b10}};
  $display("%b", value);
end`,
    answer: '101010',
    acceptedAnswers: ['6\'b101010'],
    explanation: '2\'b10을 세 번 반복 연결하면 10_10_10이다.',
  },
  {
    id: 'output-07',
    type: 'output',
    difficulty: 'easy',
    topic: 'Reduction',
    prompt: '표시되는 값은?',
    code: `
logic result;
initial begin
  result = &4'b1111;
  $display("%b", result);
end`,
    answer: '1',
    acceptedAnswers: ['1\'b1'],
    explanation: 'Reduction AND는 모든 비트가 1일 때만 1이다.',
  },
  {
    id: 'output-08',
    type: 'output',
    difficulty: 'easy',
    topic: 'Reduction',
    prompt: '표시되는 값은?',
    code: `
logic result;
initial begin
  result = ^4'b1011;
  $display("%b", result);
end`,
    answer: '1',
    acceptedAnswers: ['1\'b1'],
    explanation: '1이 세 개이므로 XOR parity 결과는 1이다.',
  },
  {
    id: 'output-09',
    type: 'output',
    difficulty: 'easy',
    topic: '시프트',
    prompt: '2진수로 표시되는 값은?',
    code: `
logic [3:0] value;
initial begin
  value = 4'b0011 << 1;
  $display("%b", value);
end`,
    answer: '0110',
    acceptedAnswers: ['4\'b0110', '110'],
    explanation: '왼쪽으로 한 칸 이동하고 오른쪽에 0을 채우면 0110이다.',
  },
  {
    id: 'output-10',
    type: 'output',
    difficulty: 'medium',
    topic: '산술 시프트',
    prompt: '2진수로 표시되는 값은?',
    code: `
logic signed [3:0] value;
initial begin
  value = 4'sb1000;
  value = value >>> 1;
  $display("%b", value);
end`,
    answer: '1100',
    acceptedAnswers: ['4\'b1100', '-4'],
    explanation: 'Signed 산술 우측 시프트는 부호 비트 1을 채운다. -8 >>> 1은 -4, 즉 1100이다.',
  },
  {
    id: 'output-11',
    type: 'output',
    difficulty: 'medium',
    topic: '4-state 비교',
    prompt: '표시되는 값은?',
    code: `
logic result;
initial begin
  result = (4'b10x1 == 4'b10x1);
  $display("%b", result);
end`,
    answer: 'x',
    acceptedAnswers: ['X', '1\'bx'],
    explanation: '논리 equality `==`의 피연산자에 X가 있어 비교가 확정되지 않으므로 결과는 X다.',
  },
  {
    id: 'output-12',
    type: 'output',
    difficulty: 'medium',
    topic: 'Case equality',
    prompt: '표시되는 값은?',
    code: `
logic result;
initial begin
  result = (4'b10x1 === 4'b10x1);
  $display("%b", result);
end`,
    answer: '1',
    acceptedAnswers: ['1\'b1'],
    explanation: 'Case equality `===`는 X도 같은 값으로 비교하므로 두 벡터는 일치한다.',
  },
  {
    id: 'output-13',
    type: 'output',
    difficulty: 'easy',
    topic: '조건 연산자',
    prompt: '10진수로 표시되는 값은?',
    code: `
logic [3:0] value;
initial begin
  value = 1'b0 ? 4'd9 : 4'd6;
  $display("%0d", value);
end`,
    answer: '6',
    explanation: '조건이 0이므로 콜론 뒤의 거짓 분기 값 6이 선택된다.',
  },
  {
    id: 'output-14',
    type: 'output',
    difficulty: 'easy',
    topic: '연산자 우선순위',
    prompt: '10진수로 표시되는 값은?',
    code: `
int value;
initial begin
  value = 2 + 3 * 4;
  $display("%0d", value);
end`,
    answer: '14',
    explanation: '곱셈이 덧셈보다 먼저 계산되어 2 + 12 = 14다.',
  },
  {
    id: 'output-15',
    type: 'output',
    difficulty: 'easy',
    topic: 'Blocking 할당',
    prompt: 'b에 표시되는 값은?',
    code: `
logic a, b;
initial begin
  a = 1'b0;
  b = 1'b0;
  a = 1'b1;
  b = a;
  $display("%b", b);
end`,
    answer: '1',
    acceptedAnswers: ['1\'b1'],
    explanation: 'Blocking 할당은 즉시 반영되므로 b는 갱신된 a의 값 1을 읽는다.',
  },
  {
    id: 'output-16',
    type: 'output',
    difficulty: 'medium',
    topic: 'Nonblocking 할당',
    prompt: '#1 뒤에 b에 표시되는 값은?',
    code: `
logic a, b;
initial begin
  a = 1'b0;
  b = 1'b0;
  a <= 1'b1;
  b <= a;
  #1 $display("%b", b);
end`,
    answer: '0',
    acceptedAnswers: ['1\'b0'],
    explanation: '두 RHS는 nonblocking 할당 예약 시점에 평가된다. b는 갱신 전 a인 0을 저장한다.',
  },
  {
    id: 'output-17',
    type: 'output',
    difficulty: 'easy',
    topic: '조합 논리',
    prompt: 'iA=1, iB=0일 때 oY의 값은?',
    code: `
logic iA = 1'b1;
logic iB = 1'b0;
logic oY;
always_comb begin
  oY = iA | iB;
end`,
    answer: '1',
    acceptedAnswers: ['1\'b1'],
    explanation: '1 OR 0은 1이다.',
  },
  {
    id: 'output-18',
    type: 'output',
    difficulty: 'easy',
    topic: '조건문',
    prompt: '표시되는 y의 값은?',
    code: `
logic a, y;
initial begin
  a = 1'b0;
  y = 1'b0;
  if (a)
    y = 1'b1;
  $display("%b", y);
end`,
    answer: '0',
    acceptedAnswers: ['1\'b0'],
    explanation: 'a가 0이므로 if 본문은 실행되지 않고 초기값 y=0이 유지된다.',
  },
  {
    id: 'output-19',
    type: 'output',
    difficulty: 'easy',
    topic: 'Case 문',
    prompt: '16진수로 표시되는 y의 값은?',
    code: `
logic [1:0] sel;
logic [7:0] y;
initial begin
  sel = 2'd2;
  case (sel)
    2'd0: y = 8'hAA;
    2'd1: y = 8'hBB;
    2'd2: y = 8'hCC;
    default: y = 8'h00;
  endcase
  $display("%h", y);
end`,
    answer: 'cc',
    acceptedAnswers: ['CC', '8\'hCC', '0xcc'],
    explanation: 'sel이 2이므로 2\'d2 항목의 8\'hCC가 선택된다.',
  },
  {
    id: 'output-20',
    type: 'output',
    difficulty: 'easy',
    topic: '반복문',
    prompt: '10진수로 표시되는 sum의 값은?',
    code: `
int sum;
initial begin
  sum = 0;
  for (int i = 0; i < 4; i++)
    sum += i;
  $display("%0d", sum);
end`,
    answer: '6',
    explanation: '0 + 1 + 2 + 3 = 6이다.',
  },
  {
    id: 'output-21',
    type: 'output',
    difficulty: 'easy',
    topic: '배열',
    prompt: '10진수로 표시되는 값은?',
    code: `
int values [0:3] = '{10, 20, 30, 40};
initial begin
  $display("%0d", values[2]);
end`,
    answer: '30',
    explanation: '인덱스는 0부터 시작하므로 values[2]는 세 번째 원소 30이다.',
  },
  {
    id: 'output-22',
    type: 'output',
    difficulty: 'easy',
    topic: 'Part-select',
    prompt: '16진수로 표시되는 값은?',
    code: `
logic [7:0] data;
initial begin
  data = 8'hAB;
  $display("%h", data[7:4]);
end`,
    answer: 'a',
    acceptedAnswers: ['A', '4\'hA', '0xa'],
    explanation: '8\'hAB의 상위 nibble [7:4]는 16진수 A다.',
  },
  {
    id: 'output-23',
    type: 'output',
    difficulty: 'medium',
    topic: 'Signed',
    prompt: '10진수로 표시되는 값은?',
    code: `
logic signed [3:0] value;
initial begin
  value = 4'b1110;
  $display("%0d", value);
end`,
    answer: '-2',
    explanation: 'Signed 4비트 1110은 2의 보수로 -2다.',
  },
  {
    id: 'output-24',
    type: 'output',
    difficulty: 'medium',
    topic: 'Unsigned',
    prompt: '10진수로 표시되는 값은?',
    code: `
logic [3:0] value;
initial begin
  value = 4'b1110;
  $display("%0d", value);
end`,
    answer: '14',
    explanation: 'Unsigned 1110은 8 + 4 + 2 = 14다.',
  },
  {
    id: 'output-25',
    type: 'output',
    difficulty: 'medium',
    topic: '$clog2',
    prompt: '10진수로 표시되는 값은?',
    code: `
localparam int WIDTH = $clog2(9);
initial begin
  $display("%0d", WIDTH);
end`,
    answer: '4',
    explanation: '2^3은 8로 부족하고 2^4는 16이므로 ceil(log2(9))는 4다.',
  },
  {
    id: 'output-26',
    type: 'output',
    difficulty: 'medium',
    topic: 'Enum',
    prompt: '10진수로 표시되는 값은?',
    code: `
typedef enum logic [1:0] { IDLE, RUN, DONE } state_t;
state_t state;
initial begin
  state = DONE;
  $display("%0d", state);
end`,
    answer: '2',
    explanation: '값을 명시하지 않은 enum은 0부터 증가하므로 IDLE=0, RUN=1, DONE=2다.',
  },
  {
    id: 'output-27',
    type: 'output',
    difficulty: 'medium',
    topic: '함수',
    prompt: '10진수로 표시되는 값은?',
    code: `
function automatic int add(input int a, input int b);
  return a + b;
endfunction

initial begin
  $display("%0d", add(3, 4));
end`,
    answer: '7',
    explanation: '함수는 두 인수를 더해 7을 반환한다.',
  },
  {
    id: 'output-28',
    type: 'output',
    difficulty: 'medium',
    topic: '후위 증가',
    prompt: '`a b` 순서로 표시되는 값은?',
    code: `
int a, b;
initial begin
  a = 5;
  b = a++;
  $display("%0d %0d", a, b);
end`,
    answer: '6 5',
    acceptedAnswers: ['a=6 b=5', '6, 5', '6,5'],
    explanation: '후위 증가 `a++`는 기존 값 5를 b에 전달한 뒤 a를 6으로 증가시킨다.',
  },
  {
    id: 'output-29',
    type: 'output',
    difficulty: 'medium',
    topic: '전위 증가',
    prompt: '`a b` 순서로 표시되는 값은?',
    code: `
int a, b;
initial begin
  a = 5;
  b = ++a;
  $display("%0d %0d", a, b);
end`,
    answer: '6 6',
    acceptedAnswers: ['a=6 b=6', '6, 6', '6,6'],
    explanation: '전위 증가 `++a`는 a를 먼저 6으로 만든 뒤 그 값을 b에 전달한다.',
  },
  {
    id: 'output-30',
    type: 'output',
    difficulty: 'medium',
    topic: '2-state 형',
    prompt: '표시되는 bit 변수 b의 값은?',
    code: `
logic four_state;
bit b;
initial begin
  four_state = 1'bx;
  b = four_state;
  $display("%b", b);
end`,
    answer: '0',
    acceptedAnswers: ['1\'b0'],
    explanation: '2-state 자료형 `bit`는 X와 Z를 표현할 수 없으므로 X를 대입하면 0으로 변환된다.',
  },
  {
    id: 'output-31',
    type: 'output',
    difficulty: 'easy',
    topic: 'String',
    prompt: '10진수로 표시되는 값은?',
    code: `
string word = "SV";
initial begin
  $display("%0d", word.len());
end`,
    answer: '2',
    explanation: '`string.len()`은 문자열의 문자 수를 반환하므로 "SV"는 2다.',
  },
  {
    id: 'output-32',
    type: 'output',
    difficulty: 'easy',
    topic: 'Queue',
    prompt: '10진수로 표시되는 queue 크기는?',
    code: `
int q[$];
initial begin
  q.push_back(3);
  q.push_back(7);
  $display("%0d", q.size());
end`,
    answer: '2',
    explanation: '두 원소를 뒤에 추가했으므로 queue의 크기는 2다.',
  },
  {
    id: 'output-33',
    type: 'output',
    difficulty: 'medium',
    topic: 'Queue',
    prompt: '`value size` 순서로 표시되는 값은?',
    code: `
int q[$] = '{3, 7};
int value;
initial begin
  value = q.pop_front();
  $display("%0d %0d", value, q.size());
end`,
    answer: '3 1',
    acceptedAnswers: ['3, 1', '3,1'],
    explanation: '`pop_front()`는 첫 원소 3을 반환하고 제거하므로 남은 크기는 1이다.',
  },
  {
    id: 'output-34',
    type: 'output',
    difficulty: 'easy',
    topic: '동적 배열',
    prompt: '10진수로 표시되는 배열 크기는?',
    code: `
int values[];
initial begin
  values = new[3];
  $display("%0d", values.size());
end`,
    answer: '3',
    explanation: '`new[3]`으로 세 원소를 할당했으므로 `size()`는 3이다.',
  },
  {
    id: 'output-35',
    type: 'output',
    difficulty: 'medium',
    topic: '연관 배열',
    prompt: '10진수로 표시되는 원소 수는?',
    code: `
int values[string];
initial begin
  values["a"] = 10;
  values["b"] = 20;
  $display("%0d", values.num());
end`,
    answer: '2',
    explanation: '서로 다른 문자열 키 두 개가 저장되어 `num()`은 2를 반환한다.',
  },
  {
    id: 'output-36',
    type: 'output',
    difficulty: 'easy',
    topic: 'Foreach',
    prompt: '10진수로 표시되는 합은?',
    code: `
int values[3] = '{1, 2, 3};
int sum = 0;
initial begin
  foreach (values[i])
    sum += values[i];
  $display("%0d", sum);
end`,
    answer: '6',
    explanation: '`foreach`가 세 원소를 모두 더하므로 결과는 1 + 2 + 3 = 6이다.',
  },
  {
    id: 'output-37',
    type: 'output',
    difficulty: 'medium',
    topic: '클래스',
    prompt: '10진수로 표시되는 값은?',
    code: `
class Packet;
  int data;
  function new(int value);
    data = value;
  endfunction
endclass

initial begin
  Packet p = new(42);
  $display("%0d", p.data);
end`,
    answer: '42',
    explanation: '생성자 인수 42가 객체의 data 속성에 저장된다.',
  },
  {
    id: 'output-38',
    type: 'output',
    difficulty: 'medium',
    topic: '다형성',
    prompt: '10진수로 표시되는 값은?',
    code: `
class Base;
  virtual function int value();
    return 1;
  endfunction
endclass

class Child extends Base;
  function int value();
    return 2;
  endfunction
endclass

initial begin
  Base b;
  Child c = new();
  b = c;
  $display("%0d", b.value());
end`,
    answer: '2',
    explanation: '기반 메서드가 virtual이므로 실제 Child 객체에서 재정의한 value()가 호출된다.',
  },
  {
    id: 'output-39',
    type: 'output',
    difficulty: 'medium',
    topic: 'Mailbox',
    prompt: '10진수로 표시되는 값은?',
    code: `
mailbox #(int) box = new();
int value;
initial begin
  box.put(9);
  box.get(value);
  $display("%0d", value);
end`,
    answer: '9',
    explanation: 'Mailbox에 넣은 정수 9를 `get`으로 꺼내 value에 저장한다.',
  },
  {
    id: 'output-40',
    type: 'output',
    difficulty: 'medium',
    topic: 'Semaphore',
    prompt: '10진수로 표시되는 값은?',
    code: `
semaphore lock = new(1);
int success;
initial begin
  success = lock.try_get(1);
  $display("%0d", success);
end`,
    answer: '1',
    explanation: 'Semaphore에 키가 하나 있으므로 `try_get(1)`은 즉시 성공해 1을 반환한다.',
  },
  {
    id: 'output-41',
    type: 'output',
    difficulty: 'medium',
    topic: '클래스 핸들',
    prompt: '10진수로 표시되는 값은?',
    code: `
class Packet;
  int data;
endclass

initial begin
  Packet a = new();
  Packet b = a;
  a.data = 12;
  $display("%0d", b.data);
end`,
    answer: '12',
    explanation: '핸들 대입은 객체를 복제하지 않는다. a와 b가 같은 객체를 가리켜 b.data도 12다.',
  },
  {
    id: 'output-42',
    type: 'output',
    difficulty: 'medium',
    topic: 'Static member',
    prompt: '10진수로 표시되는 값은?',
    code: `
class Packet;
  static int count = 0;
  function new();
    count++;
  endfunction
endclass

initial begin
  Packet a = new();
  Packet b = new();
  $display("%0d", Packet::count);
end`,
    answer: '2',
    explanation: 'Static count는 두 객체가 공유하며 생성자가 두 번 실행되어 2가 된다.',
  },
  {
    id: 'output-43',
    type: 'output',
    difficulty: 'medium',
    topic: 'this',
    prompt: '10진수로 표시되는 값은?',
    code: `
class Item;
  int value;
  function new(int value);
    this.value = value;
  endfunction
endclass

initial begin
  Item item = new(7);
  $display("%0d", item.value);
end`,
    answer: '7',
    explanation: '`this.value`에 생성자 인수 7이 저장된다.',
  },
  {
    id: 'output-44',
    type: 'output',
    difficulty: 'medium',
    topic: 'super',
    prompt: '10진수로 표시되는 값은?',
    code: `
class Parent;
  int value;
  function new(int value);
    this.value = value;
  endfunction
endclass

class Child extends Parent;
  function new();
    super.new(5);
  endfunction
endclass

initial begin
  Child c = new();
  $display("%0d", c.value);
end`,
    answer: '5',
    explanation: 'Child 생성자가 `super.new(5)`를 호출해 상속된 value를 5로 초기화한다.',
  },
  {
    id: 'output-45',
    type: 'output',
    difficulty: 'medium',
    topic: 'Constrained random',
    prompt: '`성공 여부 data` 순서로 표시되는 값은?',
    code: `
class Packet;
  rand bit [7:0] data;
  constraint c_data { data == 7; }
endclass

initial begin
  Packet p = new();
  int ok = p.randomize();
  $display("%0d %0d", ok, p.data);
end`,
    answer: '1 7',
    acceptedAnswers: ['1, 7', '1,7'],
    explanation: '모순 없는 제약이므로 randomize()는 1을 반환하고 유일한 합법 값 7이 선택된다.',
  },
  {
    id: 'output-46',
    type: 'output',
    difficulty: 'easy',
    topic: 'break',
    prompt: '10진수로 표시되는 sum은?',
    code: `
int sum = 0;
initial begin
  for (int i = 0; i < 5; i++) begin
    if (i == 3) break;
    sum += i;
  end
  $display("%0d", sum);
end`,
    answer: '3',
    explanation: 'i가 3일 때 반복을 끝내므로 0 + 1 + 2 = 3이다.',
  },
  {
    id: 'output-47',
    type: 'output',
    difficulty: 'easy',
    topic: 'continue',
    prompt: '10진수로 표시되는 sum은?',
    code: `
int sum = 0;
initial begin
  for (int i = 1; i <= 3; i++) begin
    if (i == 2) continue;
    sum += i;
  end
  $display("%0d", sum);
end`,
    answer: '4',
    explanation: 'i=2만 건너뛰므로 1 + 3 = 4다.',
  },
  {
    id: 'output-48',
    type: 'output',
    difficulty: 'easy',
    topic: 'repeat',
    prompt: '10진수로 표시되는 count는?',
    code: `
int count = 0;
initial begin
  repeat (3)
    count++;
  $display("%0d", count);
end`,
    answer: '3',
    explanation: '`repeat (3)`이 본문을 정확히 세 번 실행한다.',
  },
  {
    id: 'output-49',
    type: 'output',
    difficulty: 'easy',
    topic: 'do-while',
    prompt: '10진수로 표시되는 count는?',
    code: `
int count = 0;
initial begin
  do begin
    count++;
  end while (1'b0);
  $display("%0d", count);
end`,
    answer: '1',
    explanation: 'do-while은 조건을 나중에 검사하므로 조건이 거짓이어도 본문을 한 번 실행한다.',
  },
  {
    id: 'output-50',
    type: 'output',
    difficulty: 'easy',
    topic: 'Queue',
    prompt: '10진수로 표시되는 queue 크기는?',
    code: `
int q[$] = '{1, 2, 3};
initial begin
  q.delete();
  $display("%0d", q.size());
end`,
    answer: '0',
    explanation: '인수 없는 `delete()`는 queue의 모든 원소를 제거한다.',
  },
  {
    id: 'output-51',
    type: 'output',
    difficulty: 'medium',
    topic: 'Array method',
    prompt: '10진수로 표시되는 값은?',
    code: `
int q[$] = '{1, 2, 3};
initial begin
  $display("%0d", q.sum());
end`,
    answer: '6',
    explanation: '배열 reduction 메서드 `sum()`은 모든 원소 1, 2, 3을 더해 6을 반환한다.',
  },
  {
    id: 'output-52',
    type: 'output',
    difficulty: 'medium',
    topic: 'Array ordering',
    prompt: '정렬 후 첫 번째 원소로 표시되는 값은?',
    code: `
int q[$] = '{4, 1, 3};
initial begin
  q.sort();
  $display("%0d", q[0]);
end`,
    answer: '1',
    explanation: '`sort()`의 기본 정렬은 오름차순이므로 첫 원소는 1이다.',
  },
  {
    id: 'output-53',
    type: 'output',
    difficulty: 'medium',
    topic: 'fork-join',
    prompt: '모든 자식이 끝난 뒤 10진수로 표시되는 시각은?',
    code: `
timeunit 1ns;
timeprecision 1ps;
initial begin
  fork
    #3;
    #5;
  join
  $display("%0d", $time);
end`,
    answer: '5',
    explanation: '`join`은 두 자식이 모두 끝날 때까지 기다리므로 더 늦은 #5 시점에 진행한다.',
  },
  {
    id: 'output-54',
    type: 'output',
    difficulty: 'medium',
    topic: 'fork-join_any',
    prompt: '첫 자식이 끝난 뒤 10진수로 표시되는 시각은?',
    code: `
timeunit 1ns;
timeprecision 1ps;
initial begin
  fork
    #3;
    #5;
  join_any
  $display("%0d", $time);
  disable fork;
end`,
    answer: '3',
    explanation: '`join_any`는 첫 자식이 끝나는 3ns에 부모를 재개한다.',
  },
  {
    id: 'output-55',
    type: 'output',
    difficulty: 'medium',
    topic: 'fork-join_none',
    prompt: '두 번 표시되는 시각을 순서대로 쓰세요.',
    code: `
timeunit 1ns;
timeprecision 1ps;
initial begin
  fork
    #5;
  join_none
  $write("%0d ", $time);
  wait fork;
  $display("%0d", $time);
end`,
    answer: '0 5',
    acceptedAnswers: ['0, 5', '0,5'],
    explanation: '`join_none` 직후 부모는 0ns에 진행하고 `wait fork`는 자식이 끝나는 5ns까지 기다린다.',
  },
  {
    id: 'output-56',
    type: 'output',
    difficulty: 'medium',
    topic: 'Event',
    prompt: '10진수로 표시되는 flag 값은?',
    code: `
event done;
int flag = 0;
initial begin
  fork
    begin #5 -> done; end
    begin @done; flag = 1; end
  join
  $display("%0d", flag);
end`,
    answer: '1',
    explanation: '두 번째 프로세스가 done 이벤트를 기다리다가 5ns의 trigger를 받고 flag를 1로 바꾼다.',
  },
  {
    id: 'output-57',
    type: 'output',
    difficulty: 'medium',
    topic: 'Mailbox',
    prompt: '빈 mailbox에서 try_get이 반환하는 값은?',
    code: `
mailbox #(int) box = new();
int value;
int success;
initial begin
  success = box.try_get(value);
  $display("%0d", success);
end`,
    answer: '0',
    explanation: 'Mailbox가 비어 있어 nonblocking `try_get`은 실패하고 0을 반환한다.',
  },
  {
    id: 'output-58',
    type: 'output',
    difficulty: 'medium',
    topic: 'Semaphore',
    prompt: '10진수로 표시되는 두 번째 키 획득 결과는?',
    code: `
semaphore lock = new(1);
int success;
initial begin
  lock.get(1);
  success = lock.try_get(1);
  $display("%0d", success);
end`,
    answer: '0',
    explanation: '유일한 키를 이미 get했으므로 추가 키가 없어 `try_get(1)`은 0을 반환한다.',
  },
  {
    id: 'output-59',
    type: 'output',
    difficulty: 'medium',
    topic: 'Immediate assertion',
    prompt: '표시되는 문자열은?',
    code: `
initial begin
  assert (2 + 2 == 4)
    $display("PASS");
  else
    $display("FAIL");
end`,
    answer: 'PASS',
    acceptedAnswers: ['pass'],
    explanation: '조건이 참이므로 assertion의 성공 문장이 실행되어 PASS를 출력한다.',
  },
  {
    id: 'output-60',
    type: 'output',
    difficulty: 'medium',
    topic: 'Scope resolution',
    prompt: '10진수로 표시되는 값은?',
    code: `
package cfg_pkg;
  parameter int WIDTH = 8;
endpackage

initial begin
  $display("%0d", cfg_pkg::WIDTH);
end`,
    answer: '8',
    explanation: 'Scope resolution 연산자 `::`로 cfg_pkg 패키지의 WIDTH 상수에 접근한다.',
  },
]

export const questions = [
  ...theoryQuestions,
  ...codeQuestions,
  ...outputQuestions,
]
