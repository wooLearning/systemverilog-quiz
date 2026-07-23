const STORAGE_KEY = 'sv-quiz-progress'
const STORAGE_VERSION = 1

const emptyProgress = () => ({ answers: {}, results: {} })

export const loadProgress = (storage = localStorage) => {
  try {
    const value = JSON.parse(storage.getItem(STORAGE_KEY))

    if (value?.version !== STORAGE_VERSION) {
      return emptyProgress()
    }

    return {
      answers: value.answers ?? {},
      results: value.results ?? {},
    }
  } catch {
    return emptyProgress()
  }
}

export const saveProgress = (storage = localStorage, progress) => {
  storage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      version: STORAGE_VERSION,
      answers: progress.answers,
      results: progress.results,
    }),
  )
}

export const resetProgress = (storage = localStorage) => {
  storage.removeItem(STORAGE_KEY)
}
