<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { questions } from './data/questions'
import {
  calculateProgress,
  filterQuestions,
  gradeAnswer,
  shuffleQuestions,
} from './lib/quiz'
import { loadProgress, resetProgress, saveProgress } from './lib/storage'

const TYPE_OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'theory', label: '이론 빈칸' },
  { value: 'code', label: '코드 빈칸' },
  { value: 'output', label: '실행 결과' },
]

const TYPE_LABELS = {
  theory: '이론 빈칸',
  code: '코드 빈칸',
  output: '실행 결과',
}

const DIFFICULTY_LABELS = {
  easy: '기초',
  medium: '중급',
}

const saved = loadProgress()
const answers = reactive(saved.answers)
const results = reactive(saved.results)
const filters = reactive({ type: 'all', difficulty: 'all' })
const currentIndex = ref(0)
const wrongOnly = ref(false)
const orderIds = ref(questions.map(({ id }) => id))
const questionNumberById = new Map(
  questions.map(({ id }, index) => [id, index + 1]),
)

const visibleQuestions = computed(() => {
  let rows = filterQuestions(questions, filters)

  if (wrongOnly.value) {
    rows = rows.filter(({ id }) => results[id] === false)
  }

  const order = new Map(orderIds.value.map((id, index) => [id, index]))
  return [...rows].sort((a, b) => order.get(a.id) - order.get(b.id))
})

const currentQuestion = computed(
  () => visibleQuestions.value[currentIndex.value],
)

const answerModel = computed({
  get: () => (currentQuestion.value ? answers[currentQuestion.value.id] ?? '' : ''),
  set: (value) => {
    if (currentQuestion.value) {
      answers[currentQuestion.value.id] = value
    }
  },
})

const progress = computed(() => calculateProgress(questions.length, results))
const currentAnswered = computed(
  () =>
    currentQuestion.value &&
    currentQuestion.value.id in results,
)
const currentCorrect = computed(
  () => currentQuestion.value && results[currentQuestion.value.id] === true,
)

const progressStyle = computed(() => ({
  '--progress': `${progress.value.percent}%`,
}))

watch(
  () => [filters.type, filters.difficulty, wrongOnly.value],
  () => {
    currentIndex.value = 0
  },
)

watch(
  () => visibleQuestions.value.length,
  (length) => {
    if (length > 0 && currentIndex.value >= length) {
      currentIndex.value = length - 1
    }
  },
)

const persist = () => {
  saveProgress(localStorage, { answers, results })
}

const submitAnswer = () => {
  if (!currentQuestion.value || !answerModel.value.trim()) {
    return
  }

  results[currentQuestion.value.id] = gradeAnswer(
    currentQuestion.value,
    answerModel.value,
  )
  persist()
}

const move = (offset) => {
  const nextIndex = currentIndex.value + offset

  if (nextIndex >= 0 && nextIndex < visibleQuestions.value.length) {
    currentIndex.value = nextIndex
  }
}

const shuffle = () => {
  orderIds.value = shuffleQuestions(questions).map(({ id }) => id)
  currentIndex.value = 0
}

const clearProgress = () => {
  for (const key of Object.keys(answers)) {
    delete answers[key]
  }

  for (const key of Object.keys(results)) {
    delete results[key]
  }

  resetProgress()
  wrongOnly.value = false
  currentIndex.value = 0
}

const showAllQuestions = () => {
  wrongOnly.value = false
  filters.type = 'all'
  filters.difficulty = 'all'
}

const questionNumber = (id) => questionNumberById.get(id)

const jumpToQuestion = async (id) => {
  filters.type = 'all'
  filters.difficulty = 'all'
  wrongOnly.value = false
  orderIds.value = questions.map(({ id: questionId }) => questionId)
  await nextTick()
  currentIndex.value = visibleQuestions.value.findIndex(
    ({ id: questionId }) => questionId === id,
  )
}
</script>

<template>
  <div class="site-shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="SV Quiz 처음으로">
        <span class="brand-mark">SV</span>
        <span>Quiz</span>
      </a>
      <div class="topbar-status">
        <span class="status-dot" aria-hidden="true"></span>
        진도 자동 저장
      </div>
    </header>

    <main>
      <section class="hero" aria-labelledby="page-title">
        <p class="eyebrow">SYSTEMVERILOG PRACTICE</p>
        <h1 id="page-title">
          SystemVerilog,
          <span>읽고 채우며 익히세요.</span>
        </h1>
        <p class="hero-copy">
          이론부터 코드, 실행 결과까지. 핵심 개념을 짧은 문제로 반복하며
          확실하게 내 것으로 만드세요.
        </p>
        <div class="hero-facts" aria-label="퀴즈 구성">
          <div>
            <strong>180문제</strong>
            <span>풍부한 연습</span>
          </div>
          <div>
            <strong>3가지</strong>
            <span>문제 유형</span>
          </div>
          <div>
            <strong>즉시</strong>
            <span>채점과 해설</span>
          </div>
        </div>
      </section>

      <section class="workspace" aria-label="퀴즈 풀기">
        <aside class="control-panel">
          <div class="progress-card">
            <div class="progress-heading">
              <div>
                <span class="panel-label">나의 진도</span>
                <strong>{{ progress.percent }}%</strong>
              </div>
              <div
                class="progress-ring"
                :style="progressStyle"
                role="img"
                :aria-label="`전체 진도 ${progress.percent}%`"
              >
                <span>{{ progress.answered }}</span>
              </div>
            </div>
            <div class="progress-track" aria-hidden="true">
              <span :style="{ width: `${progress.percent}%` }"></span>
            </div>
            <div class="progress-stats">
              <div>
                <span class="stat-dot correct-dot"></span>
                <span>정답</span>
                <strong>{{ progress.correct }}</strong>
              </div>
              <div>
                <span class="stat-dot wrong-dot"></span>
                <span>오답</span>
                <strong>{{ progress.answered - progress.correct }}</strong>
              </div>
            </div>
          </div>

          <div class="filter-card">
            <span class="panel-label">문제 유형</span>
            <div class="type-list">
              <button
                v-for="option in TYPE_OPTIONS"
                :key="option.value"
                type="button"
                :class="{ active: filters.type === option.value }"
                @click="filters.type = option.value"
              >
                <span>{{ option.label }}</span>
                <span class="type-count">
                  {{
                    option.value === 'all'
                      ? questions.length
                      : questions.filter(({ type }) => type === option.value).length
                  }}
                </span>
              </button>
            </div>
          </div>

          <div class="filter-card compact-filter">
            <label class="panel-label" for="difficulty">난이도</label>
            <select id="difficulty" v-model="filters.difficulty">
              <option value="all">전체 난이도</option>
              <option value="easy">기초</option>
              <option value="medium">중급</option>
            </select>
          </div>

          <details class="filter-card number-card">
            <summary>
              <span class="panel-label">문제 번호로 이동</span>
              <span aria-hidden="true">⌄</span>
            </summary>
            <div class="number-grid" aria-label="전체 문제 번호">
              <button
                v-for="(question, index) in questions"
                :key="question.id"
                type="button"
                :aria-label="`${index + 1}번 문제로 이동`"
                :class="{
                  active: currentQuestion?.id === question.id,
                  correct: results[question.id] === true,
                  wrong: results[question.id] === false,
                }"
                @click="jumpToQuestion(question.id)"
              >
                {{ index + 1 }}
              </button>
            </div>
            <div class="number-legend" aria-hidden="true">
              <span><i class="current"></i>현재</span>
              <span><i class="done"></i>정답</span>
              <span><i class="missed"></i>오답</span>
            </div>
          </details>

          <div class="side-actions">
            <button type="button" class="utility-button" @click="shuffle">
              <span aria-hidden="true">↝</span>
              문제 섞기
            </button>
            <button
              type="button"
              class="utility-button"
              :class="{ active: wrongOnly }"
              @click="wrongOnly = !wrongOnly"
            >
              <span aria-hidden="true">↺</span>
              오답만 풀기
            </button>
            <button type="button" class="reset-button" @click="clearProgress">
              진도 초기화
            </button>
          </div>
        </aside>

        <section v-if="currentQuestion" class="question-card">
          <div class="question-topline">
            <div class="question-tags">
              <span class="type-badge">{{ TYPE_LABELS[currentQuestion.type] }}</span>
              <span>{{ DIFFICULTY_LABELS[currentQuestion.difficulty] }}</span>
              <span>{{ currentQuestion.topic }}</span>
            </div>
            <span class="question-position">
              {{ questionNumber(currentQuestion.id) }} / {{ questions.length }}
            </span>
          </div>

          <div class="question-body">
            <p class="question-kicker">
              QUESTION {{ questionNumber(currentQuestion.id) }}
            </p>
            <h2>{{ currentQuestion.prompt }}</h2>

            <pre v-if="currentQuestion.code" class="code-block"><code>{{ currentQuestion.code.trim() }}</code></pre>

            <form @submit.prevent="submitAnswer">
              <label for="answer">정답 입력</label>
              <div class="answer-row">
                <input
                  id="answer"
                  v-model="answerModel"
                  data-testid="answer-input"
                  type="text"
                  autocomplete="off"
                  spellcheck="false"
                  :placeholder="
                    currentQuestion.type === 'output'
                      ? '실행 결과를 입력하세요'
                      : '빈칸에 들어갈 답을 입력하세요'
                  "
                />
                <button type="submit" :disabled="!answerModel.trim()">
                  채점하기
                </button>
              </div>
              <p class="input-help">Enter 키로 바로 채점할 수 있어요.</p>
            </form>

            <div
              v-if="currentAnswered"
              class="feedback"
              :class="currentCorrect ? 'correct' : 'wrong'"
              aria-live="polite"
            >
              <div class="feedback-icon" aria-hidden="true">
                {{ currentCorrect ? '✓' : '!' }}
              </div>
              <div>
                <strong>{{
                  currentCorrect ? '정답입니다.' : '한 번 더 기억해 두세요.'
                }}</strong>
                <p v-if="!currentCorrect" class="correct-answer">
                  정답 <code>{{ currentQuestion.answer }}</code>
                </p>
                <p>{{ currentQuestion.explanation }}</p>
              </div>
            </div>
          </div>

          <div class="question-navigation">
            <button
              type="button"
              class="nav-button secondary"
              :disabled="currentIndex === 0"
              @click="move(-1)"
            >
              <span aria-hidden="true">←</span>
              이전
            </button>
            <button
              type="button"
              class="nav-button primary"
              :disabled="currentIndex === visibleQuestions.length - 1"
              @click="move(1)"
            >
              다음 문제
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>

        <section v-else class="question-card empty-state">
          <div class="empty-icon" aria-hidden="true">✓</div>
          <h2>조건에 맞는 문제가 없어요.</h2>
          <p v-if="wrongOnly">현재 필터에서 다시 풀 오답이 없습니다.</p>
          <p v-else>다른 문제 유형이나 난이도를 선택해 보세요.</p>
          <button type="button" class="nav-button primary" @click="showAllQuestions">
            전체 문제 보기
          </button>
        </section>
      </section>
    </main>

    <footer>
      <p>SystemVerilog 학습을 위한 비공식 연습 도구</p>
      <a
        href="https://chipverify.com/tutorials/systemverilog"
        target="_blank"
        rel="noreferrer"
      >
        주제 구성 참고 · ChipVerify ↗
      </a>
    </footer>
  </div>
</template>
