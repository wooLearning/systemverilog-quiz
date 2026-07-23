# SystemVerilog Quiz Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers-subagent-driven-development (recommended) or superpowers-executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish a polished Korean SystemVerilog practice site with 180 validated questions, immediate grading, explanations, number navigation, filters, shuffling, and local progress.

**Architecture:** A Vue 3 single-page application keeps question content, pure quiz logic, and browser persistence in separate modules. Vitest covers behavior and question-data integrity, Vite produces the static GitHub Pages bundle, and GitHub Actions deploys it from `main`.

**Tech Stack:** Vue 3, Vite, Vitest, CSS, GitHub Actions, GitHub Pages

---

## File map

- `package.json`: scripts and dependencies
- `vite.config.js`: Vue, test environment, and GitHub Pages base path
- `index.html`: page shell and metadata
- `src/main.js`: Vue entry point
- `src/App.vue`: complete single-page quiz experience
- `src/styles.css`: Apple-inspired responsive visual system
- `src/data/questions.js`: 180 reviewed SystemVerilog questions
- `src/lib/quiz.js`: pure normalization, grading, filtering, shuffle, and progress logic
- `src/lib/storage.js`: defensive localStorage load/save/reset
- `src/lib/quiz.test.js`: quiz behavior tests
- `src/data/questions.test.js`: question schema and inventory tests
- `.github/workflows/deploy.yml`: Pages build and deployment
- `README.md`: local use and published-site documentation

### Task 1: Project scaffold and failing quiz-logic tests

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `src/lib/quiz.test.js`

- [ ] **Step 1: Create the minimal package manifest**

```json
{
  "scripts": {
    "dev": "vite",
    "test": "vitest run",
    "build": "vite build"
  },
  "dependencies": {
    "vue": "^3.5.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^6.0.0",
    "vite": "^7.0.0",
    "vitest": "^3.2.0"
  }
}
```

- [ ] **Step 2: Write failing tests for normalization, grading, filtering, shuffling, and progress**

```js
import { describe, expect, it } from 'vitest'
import { calculateProgress, filterQuestions, gradeAnswer, normalizeAnswer, shuffleQuestions } from './quiz'

describe('quiz logic', () => {
  it('normalizes whitespace and case', () => expect(normalizeAnswer('  Always_FF  ')).toBe('always_ff'))
  it('accepts a listed equivalent answer', () => expect(gradeAnswer({ answer: 'logic', acceptedAnswers: ['reg'] }, ' REG ')).toBe(true))
  it('filters by type and difficulty', () => {
    const rows = [{ type: 'theory', difficulty: 'easy' }, { type: 'code', difficulty: 'medium' }]
    expect(filterQuestions(rows, { type: 'code', difficulty: 'medium' })).toHaveLength(1)
  })
  it('returns a new shuffled array with the same members', () => {
    const rows = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
    const result = shuffleQuestions(rows, () => 0.25)
    expect(result).not.toBe(rows)
    expect(result.map(({ id }) => id).sort()).toEqual(['a', 'b', 'c'])
  })
  it('calculates answered, correct, and percent', () => {
    expect(calculateProgress(4, { a: true, b: false })).toEqual({ answered: 2, correct: 1, percent: 50 })
  })
})
```

- [ ] **Step 3: Install dependencies and verify RED**

Run: `npm install && npm test`

Expected: FAIL because `src/lib/quiz.js` does not exist.

### Task 2: Minimal quiz logic

**Files:**
- Create: `src/lib/quiz.js`
- Test: `src/lib/quiz.test.js`

- [ ] **Step 1: Implement only the tested pure functions**

```js
export const normalizeAnswer = (value) => String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase()
export const gradeAnswer = (question, response) =>
  [question.answer, ...(question.acceptedAnswers ?? [])].some((answer) => normalizeAnswer(answer) === normalizeAnswer(response))
export const filterQuestions = (questions, filters) =>
  questions.filter((question) =>
    (filters.type === 'all' || question.type === filters.type) &&
    (filters.difficulty === 'all' || question.difficulty === filters.difficulty))
export const shuffleQuestions = (questions, random = Math.random) => {
  const result = [...questions]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
export const calculateProgress = (total, results) => {
  const values = Object.values(results)
  return { answered: values.length, correct: values.filter(Boolean).length, percent: total ? Math.round(values.length / total * 100) : 0 }
}
```

- [ ] **Step 2: Verify GREEN**

Run: `npm test`

Expected: 5 tests pass.

### Task 3: Question inventory by schema-first TDD

**Files:**
- Create: `src/data/questions.test.js`
- Create: `src/data/questions.js`

- [ ] **Step 1: Write the failing inventory test**

```js
import { describe, expect, it } from 'vitest'
import { questions } from './questions'

describe('question inventory', () => {
  it('contains exactly 180 questions, 60 per type', () => {
    expect(questions).toHaveLength(180)
    for (const type of ['theory', 'code', 'output']) {
      expect(questions.filter((question) => question.type === type)).toHaveLength(60)
    }
  })
  it('uses unique ids and complete fields', () => {
    expect(new Set(questions.map(({ id }) => id)).size).toBe(180)
    for (const question of questions) {
      expect(['theory', 'code', 'output']).toContain(question.type)
      expect(['easy', 'medium']).toContain(question.difficulty)
      for (const key of ['id', 'topic', 'prompt', 'answer', 'explanation']) expect(question[key]).toBeTruthy()
    }
  })
})
```

- [ ] **Step 2: Verify RED**

Run: `npm test -- src/data/questions.test.js`

Expected: FAIL because `src/data/questions.js` does not exist.

- [ ] **Step 3: Add 60 theory, 60 code, and 60 deterministic output questions**

Each entry must follow:

```js
{
  id: 'theory-01',
  type: 'theory',
  difficulty: 'easy',
  topic: '절차 블록',
  prompt: '조합 논리를 표현할 때 권장되는 절차 블록은 ____이다.',
  answer: 'always_comb',
  acceptedAnswers: [],
  explanation: 'always_comb은 감도 목록을 자동으로 구성하고 조합 논리 의도를 명확히 표현한다.'
}
```

- [ ] **Step 4: Verify GREEN and inspect all question code**

Run: `npm test -- src/data/questions.test.js`

Expected: 2 tests pass with 180 unique questions.

### Task 4: Defensive browser persistence

**Files:**
- Create: `src/lib/storage.test.js`
- Create: `src/lib/storage.js`

- [ ] **Step 1: Write failing storage tests with an in-memory Storage implementation**

```js
import { expect, it } from 'vitest'
import { loadProgress, saveProgress } from './storage'

it('returns empty progress for malformed JSON', () => {
  const storage = { getItem: () => '{broken' }
  expect(loadProgress(storage)).toEqual({ answers: {}, results: {} })
})

it('saves versioned progress', () => {
  let saved
  const storage = { setItem: (_key, value) => { saved = JSON.parse(value) } }
  saveProgress(storage, { answers: { a: 'x' }, results: { a: true } })
  expect(saved.version).toBe(1)
})
```

- [ ] **Step 2: Verify RED**

Run: `npm test -- src/lib/storage.test.js`

Expected: FAIL because `src/lib/storage.js` does not exist.

- [ ] **Step 3: Implement versioned load, save, and reset**

```js
const KEY = 'sv-quiz-progress'
const EMPTY = { answers: {}, results: {} }
export const loadProgress = (storage = localStorage) => {
  try {
    const value = JSON.parse(storage.getItem(KEY))
    return value?.version === 1 ? { answers: value.answers ?? {}, results: value.results ?? {} } : EMPTY
  } catch {
    return EMPTY
  }
}
export const saveProgress = (storage = localStorage, progress) =>
  storage.setItem(KEY, JSON.stringify({ version: 1, ...progress }))
export const resetProgress = (storage = localStorage) => storage.removeItem(KEY)
```

- [ ] **Step 4: Verify GREEN**

Run: `npm test`

Expected: all logic, inventory, and storage tests pass.

### Task 5: Quiz interface

**Files:**
- Create: `index.html`
- Create: `src/main.js`
- Create: `src/App.vue`
- Create: `src/styles.css`

- [ ] **Step 1: Build the accessible single-page UI**

`App.vue` must bind filters to the pure filtering function, grade through `gradeAnswer`, save each answer, expose previous/next/shuffle/wrong-only/reset controls, render code in `<pre><code>`, and place grading feedback in `aria-live="polite"`.

- [ ] **Step 2: Add the Apple-inspired responsive visual system**

Use system fonts, `#f5f5f7` page background, white cards, `#0071e3` accent, 20–32px radii, subtle shadows, visible focus rings, a single-column mobile breakpoint at 720px, and reduced-motion support.

- [ ] **Step 3: Add metadata and Vue entry point**

The document title must be `SV Quiz — SystemVerilog 실전 퀴즈`, and the app must mount with `createApp(App).mount('#app')`.

- [ ] **Step 4: Verify tests and build**

Run: `npm test && npm run build`

Expected: all tests pass and `dist/index.html` is generated.

### Task 6: GitHub Pages publishing

**Files:**
- Create: `.github/workflows/deploy.yml`
- Create: `README.md`
- Modify: `vite.config.js`

- [ ] **Step 1: Configure the static base path**

```js
export default defineConfig({
  base: '/systemverilog-quiz/',
  plugins: [vue()],
  test: { environment: 'node' }
})
```

- [ ] **Step 2: Add the official Pages workflow**

The workflow checks out `main`, sets up Node 24 with npm caching, runs `npm ci`, `npm test`, and `npm run build`, uploads `dist`, and deploys through `actions/deploy-pages`.

- [ ] **Step 3: Document local commands and published URL**

`README.md` includes question types, features, `npm install`, `npm run dev`, `npm test`, and the final GitHub Pages link.

- [ ] **Step 4: Run final verification**

Run: `npm test && npm run build && git diff --check`

Expected: all tests pass, build exits 0, and diff check is clean.

- [ ] **Step 5: Commit, merge to main, create the public remote, push, and enable Pages Actions**

Run:

```powershell
git add package.json package-lock.json vite.config.js index.html src .github README.md docs
git commit -m "feat: build SystemVerilog quiz site"
git switch main
git merge --ff-only agent/build-systemverilog-quiz
gh repo create wooLearning/systemverilog-quiz --public --source . --remote origin --push
gh api -X POST repos/wooLearning/systemverilog-quiz/pages -f build_type=workflow
```

Expected: repository exists at `https://github.com/wooLearning/systemverilog-quiz` and the Pages workflow starts.

- [ ] **Step 6: Verify the deployed site**

Run:

```powershell
gh run watch --exit-status
Invoke-WebRequest -Uri 'https://woolearning.github.io/systemverilog-quiz/' -UseBasicParsing
```

Expected: workflow succeeds and the published page returns HTTP 200 with the quiz title.
