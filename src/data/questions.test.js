import { describe, expect, it } from 'vitest'
import { questions } from './questions'

const REQUIRED_FIELDS = [
  'id',
  'type',
  'difficulty',
  'topic',
  'prompt',
  'answer',
  'explanation',
]

describe('question inventory', () => {
  it('contains exactly 180 questions, 60 per type', () => {
    expect(questions).toHaveLength(180)

    for (const type of ['theory', 'code', 'output']) {
      expect(questions.filter((question) => question.type === type)).toHaveLength(
        60,
      )
    }
  })

  it('uses unique ids and complete fields', () => {
    expect(new Set(questions.map(({ id }) => id)).size).toBe(180)

    for (const question of questions) {
      expect(['theory', 'code', 'output']).toContain(question.type)
      expect(['easy', 'medium']).toContain(question.difficulty)

      for (const key of REQUIRED_FIELDS) {
        expect(question[key], `${question.id}.${key}`).toBeTruthy()
      }
    }
  })

  it('provides code for every code and output question', () => {
    const codeQuestions = questions.filter(({ type }) => type !== 'theory')

    for (const question of codeQuestions) {
      expect(question.code, `${question.id}.code`).toContain('\n')
    }
  })
})
