// Helpers for the quiz builder state (questions with answers).

let counter = 0
const nextId = () => {
  counter += 1
  return counter
}

export const createAnswer = () => ({ id: nextId(), text: '', correct: false })

export const createQuestion = () => ({
  id: nextId(),
  text: '',
  files: [],
  type: '',
  point: '',
  answers: [createAnswer(), createAnswer()],
})

// Turn plain sample questions ({ text, type, point, answers: [[text, correct]] }) into builder state.
export const hydrateQuestions = (items) =>
  items.map((item) => ({
    id: nextId(),
    text: item.text,
    files: [],
    type: item.type,
    point: item.point,
    answers: item.answers.map(([text, correct]) => ({ id: nextId(), text, correct })),
  }))

// Keep exactly `count` questions: append empty ones or trim the end.
export function syncQuestions(questions, count) {
  const target = Math.min(Math.max(Number(count) || 1, 1), 50)
  if (questions.length >= target) return questions.slice(0, target)
  return [...questions, ...Array.from({ length: target - questions.length }, createQuestion)]
}

// Single choice questions keep one correct answer, multiple choice may keep several.
export function toggleCorrect(question, answerId) {
  const answers = question.answers.map((answer) => {
    if (answer.id === answerId) return { ...answer, correct: !answer.correct }
    return question.type === 'multiple' ? answer : { ...answer, correct: false }
  })
  return { ...question, answers }
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

// "2025-06-29" -> "29 Jun 2025"
export function formatDate(value) {
  if (!value) return '-'
  const [year, month, day] = value.split('-').map(Number)
  return dateFormat.format(new Date(year, month - 1, day))
}
