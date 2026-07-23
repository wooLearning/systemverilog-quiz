import { describe, expect, it } from 'vitest'
import {
  calculateProgress,
  filterQuestions,
  gradeAnswer,
  normalizeAnswer,
  shuffleQuestions,
} from './quiz'

describe('quiz logic', () => {
  it('normalizes whitespace and case', () => {
    expect(normalizeAnswer('  Always_FF  ')).toBe('always_ff')
    expect(normalizeAnswer('logic   [3:0]')).toBe('logic [3:0]')
  })

  it('accepts a listed equivalent answer', () => {
    expect(
      gradeAnswer({ answer: 'logic', acceptedAnswers: ['reg'] }, ' REG '),
    ).toBe(true)
  })

  it('rejects an unrelated answer', () => {
    expect(
      gradeAnswer({ answer: 'always_ff', acceptedAnswers: [] }, 'always_comb'),
    ).toBe(false)
  })

  it('filters by type and difficulty', () => {
    const rows = [
      { type: 'theory', difficulty: 'easy' },
      { type: 'code', difficulty: 'medium' },
      { type: 'code', difficulty: 'easy' },
    ]

    expect(
      filterQuestions(rows, { type: 'code', difficulty: 'medium' }),
    ).toHaveLength(1)
    expect(
      filterQuestions(rows, { type: 'all', difficulty: 'easy' }),
    ).toHaveLength(2)
  })

  it('returns a new shuffled array with the same members', () => {
    const rows = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
    const result = shuffleQuestions(rows, () => 0.25)

    expect(result).not.toBe(rows)
    expect(result.map(({ id }) => id).sort()).toEqual(['a', 'b', 'c'])
  })

  it('calculates answered, correct, and percent', () => {
    expect(calculateProgress(4, { a: true, b: false })).toEqual({
      answered: 2,
      correct: 1,
      percent: 50,
    })
  })
})
