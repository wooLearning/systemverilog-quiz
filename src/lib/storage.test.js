import { describe, expect, it } from 'vitest'
import { loadProgress, resetProgress, saveProgress } from './storage'

describe('progress storage', () => {
  it('returns empty progress for malformed JSON', () => {
    const storage = { getItem: () => '{broken' }

    expect(loadProgress(storage)).toEqual({ answers: {}, results: {} })
  })

  it('returns empty progress for an unknown schema version', () => {
    const storage = { getItem: () => JSON.stringify({ version: 99 }) }

    expect(loadProgress(storage)).toEqual({ answers: {}, results: {} })
  })

  it('saves versioned progress', () => {
    let saved
    const storage = {
      setItem: (_key, value) => {
        saved = JSON.parse(value)
      },
    }

    saveProgress(storage, {
      answers: { a: 'logic' },
      results: { a: true },
    })

    expect(saved).toEqual({
      version: 1,
      answers: { a: 'logic' },
      results: { a: true },
    })
  })

  it('removes saved progress', () => {
    let removedKey
    const storage = {
      removeItem: (key) => {
        removedKey = key
      },
    }

    resetProgress(storage)

    expect(removedKey).toBe('sv-quiz-progress')
  })
})
