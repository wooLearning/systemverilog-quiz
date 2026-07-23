export const normalizeAnswer = (value) =>
  String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase()

export const gradeAnswer = (question, response) => {
  const accepted = [question.answer, ...(question.acceptedAnswers ?? [])]
  const normalizedResponse = normalizeAnswer(response)

  return accepted.some(
    (answer) => normalizeAnswer(answer) === normalizedResponse,
  )
}

export const filterQuestions = (questions, filters) =>
  questions.filter(
    (question) =>
      (filters.type === 'all' || question.type === filters.type) &&
      (filters.difficulty === 'all' ||
        question.difficulty === filters.difficulty),
  )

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

  return {
    answered: values.length,
    correct: values.filter(Boolean).length,
    percent: total ? Math.round((values.length / total) * 100) : 0,
  }
}
