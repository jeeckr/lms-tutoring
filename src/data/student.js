// Dummy data for the student portal. Everything here is fictional.
// Dates are built relative to today so the demo never goes stale.

export const STUDENT_VECTOR = '/assets/images/student-profile-vector.svg'

// ---------------------------------------------------------------- date helpers
export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const today = new Date()
today.setHours(0, 0, 0, 0)

/** Date `days` away from today at the given time. */
const at = (days, hour = 20, minute = 0) => {
  const date = new Date(today)
  date.setDate(date.getDate() + days)
  date.setHours(hour, minute, 0, 0)
  return date
}

const pad = (value) => String(value).padStart(2, '0')
export const fmtTime = (date) => {
  const hour = date.getHours()
  return `${hour % 12 || 12}:${pad(date.getMinutes())} ${hour < 12 ? 'AM' : 'PM'}`
}
export const fmtDay = (date) => `${date.getDate()} ${months[date.getMonth()]}`
export const fmtDateTime = (date) => `${fmtDay(date)} · ${fmtTime(date)}`
const fmtLogDay = (date) => `${fmtDay(date)} (${weekdays[date.getDay()]})`
const fmtLong = (date) => `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
const toKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
const toLocalIso = (date) => `${toKey(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`

export const todayLabel = `${fmtDay(today)} | ${weekdays[today.getDay()]}`

const YEAR = today.getFullYear()
const level = (form) => `Form ${form} (${YEAR})`

// ---------------------------------------------------------------- tutors
const person = (name, number) => ({ name, image: `/assets/images/people/tutor-${number}.svg` })

export const TUTORS = {
  nurul: person('Ms Nurul Aina', 1),
  daniel: person('Mr Daniel Lim', 2),
  farah: person('Cikgu Farah Zainal', 3),
  fathi: person('Sir Fathi', 4),
  priya: person('Ms Priya Nair', 5),
  hafiz: person('Mr Hafiz Kamal', 6),
}

const tutorImages = Object.fromEntries(Object.values(TUTORS).map((tutor) => [tutor.name, tutor.image]))
export const tutorImage = (name) => tutorImages[name] ?? TUTORS.nurul.image

// ---------------------------------------------------------------- status styles
export const classStatuses = [
  { label: 'Live', dot: 'bg-green-100', text: 'text-green-100', color: '#28B700' },
  { label: 'Upcoming', dot: 'bg-blue-200', text: 'text-blue-200', color: '#13EFD9' },
  { label: 'Cancelled', dot: 'bg-red-100', text: 'text-red-100', color: '#B70000' },
  { label: 'Combined', dot: 'bg-purple-100', text: 'text-purple-100', color: '#CD1AFF' },
  { label: 'Replacement', dot: 'bg-yellow-200', text: 'text-yellow-200', color: '#E8E113' },
  { label: 'Relief', dot: 'bg-white', text: 'text-white', color: 'white' },
]

const statusInfo = (label) => classStatuses.find((status) => status.label === label)

export const logStatusStyles = {
  Live: 'bg-green-900 text-green-100',
  Upcoming: 'bg-teal-900 text-blue-200',
  Replacement: 'bg-green-950 text-yellow-200',
  Completed: 'bg-gray-800 text-gray-75',
  Cancelled: 'bg-red-900 text-[#FF8A8A]',
  Relief: 'bg-gray-925 text-white',
}

// ---------------------------------------------------------------- quizzes
const q = (text, options, correct) => ({ text, options, correct })

const questionBank = {
  'Add Math': [
    q('Differentiate y = 3x² + 5x − 7 with respect to x.', ['6x + 5', '3x + 5', '6x − 7', '6x² + 5'], 0),
    q('Find the gradient of the curve y = x³ at x = 2.', ['6', '8', '12', '4'], 2),
    q('If f(x) = (2x + 1)⁴, what is f′(x)?', ['4(2x + 1)³', '8(2x + 1)³', '2(2x + 1)³', '8(2x + 1)⁴'], 1),
    q('The stationary points of a curve occur where…', ['y = 0', 'dy/dx = 0', 'd²y/dx² = 0', 'x = 0'], 1),
    q('Differentiate y = x sin x.', ['cos x', 'x cos x', 'sin x + x cos x', 'sin x − x cos x'], 2),
    q('Evaluate the integral of 4x dx.', ['2x² + c', '4x² + c', 'x² + c', '2x + c'], 0),
  ],
  Physics: [
    q('What is the SI unit of force?', ['Joule', 'Newton', 'Watt', 'Pascal'], 1),
    q('A car accelerates from 0 to 20 m/s in 5 s. What is its acceleration?', ['2 m/s²', '4 m/s²', '5 m/s²', '100 m/s²'], 1),
    q('Which of these quantities is a vector?', ['Speed', 'Mass', 'Velocity', 'Energy'], 2),
    q('Work done is equal to…', ['Force × distance', 'Force ÷ distance', 'Mass × speed', 'Power × mass'], 0),
    q('Light changes direction when it enters glass. This is called…', ['Reflection', 'Diffraction', 'Refraction', 'Dispersion'], 2),
  ],
  Chemistry: [
    q('What is the atomic number of carbon?', ['6', '12', '8', '14'], 0),
    q('Which gas is released when zinc reacts with dilute hydrochloric acid?', ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Chlorine'], 1),
    q('What is the pH of a neutral solution at 25 °C?', ['0', '7', '14', '1'], 1),
    q('What type of bond is found in sodium chloride?', ['Covalent', 'Metallic', 'Ionic', 'Hydrogen'], 2),
    q('How many moles are in 36 g of water (Mr = 18)?', ['1', '2', '3', '0.5'], 1),
  ],
  Biology: [
    q('Which organelle is known as the powerhouse of the cell?', ['Nucleus', 'Ribosome', 'Mitochondrion', 'Vacuole'], 2),
    q('Which blood cells help to fight infection?', ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma'], 1),
    q('Photosynthesis takes place in the…', ['Chloroplast', 'Mitochondrion', 'Golgi body', 'Nucleus'], 0),
    q('Water moving across a partially permeable membrane is called…', ['Diffusion', 'Osmosis', 'Active transport', 'Filtration'], 1),
    q('Which organ produces insulin?', ['Liver', 'Kidney', 'Pancreas', 'Stomach'], 2),
  ],
  English: [
    q('Choose the correct sentence.', ["She don't like tea.", "She doesn't like tea.", 'She not like tea.', 'She no likes tea.'], 1),
    q('Which word is closest in meaning to "rapid"?', ['Slow', 'Quick', 'Weak', 'Quiet'], 1),
    q('"The wind whispered through the trees" is an example of…', ['Simile', 'Personification', 'Hyperbole', 'Irony'], 1),
    q('What is the past tense of "begin"?', ['Begun', 'Began', 'Beginned', 'Begin'], 1),
    q('Which of these words is a noun?', ['Quickly', 'Happiness', 'Run', 'Bright'], 1),
  ],
}

const quizList = [
  { id: 1, subject: 'Add Math', title: 'Differentiation: Set A', form: 4, due: 2, hour: 20, attemptsLeft: 2, time: '15 mins' },
  { id: 2, subject: 'Physics', title: 'Forces and Motion Check', form: 4, due: 3, hour: 23, attemptsLeft: 1, time: '10 mins' },
  { id: 3, subject: 'Chemistry', title: 'Mole Concept Quiz', form: 5, due: 5, hour: 18, attemptsLeft: 3, time: '12 mins' },
  { id: 4, subject: 'Biology', title: 'Cell Structure Mini Quiz', form: 4, due: 6, hour: 21, attemptsLeft: 2, time: '8 mins' },
  { id: 5, subject: 'English', title: 'Grammar Drill: Tenses', form: 3, due: 9, hour: 22, attemptsLeft: 3, time: '10 mins' },
  {
    id: 6,
    subject: 'Add Math',
    title: 'Applications of Differentiation: Rates of Change, Stationary Points and Curve Sketching Mock Test',
    form: 4,
    due: 12,
    hour: 20,
    attemptsLeft: 2,
    time: '20 mins',
    count: 4,
  },
  {
    id: 7, subject: 'Add Math', title: 'Indices and Logarithms: Set B', form: 4, due: -6, hour: 20, attemptsLeft: 1, time: '15 mins',
    submittedDays: -7, score: 83, feedback: 'Strong work on logarithms. Revise the change of base rule.',
  },
  {
    id: 8, subject: 'Add Math', title: 'Quadratic Functions Review', form: 4, due: -13, hour: 20, attemptsLeft: 0, time: '15 mins',
    submittedDays: -14, score: 67, feedback: 'Good effort! Review Q5 and the discriminant.',
  },
]

export const quizzes = quizList.map((item) => {
  const bank = questionBank[item.subject]
  const questions = bank.slice(0, item.count ?? bank.length).map((entry, index) => ({ id: index + 1, ...entry }))
  const submitted = item.submittedDays !== undefined
  return {
    id: item.id,
    subject: item.subject,
    level: level(item.form),
    title: item.title,
    dueDate: fmtDay(at(item.due)),
    dueDateTime: fmtDateTime(at(item.due, item.hour)),
    attemptsLeft: item.attemptsLeft,
    estimatedTime: item.time,
    questions,
    submitted,
    score: item.score,
    feedback: item.feedback ?? 'Nice attempt, keep practising!',
    submittedOn: submitted ? `${fmtDay(at(item.submittedDays))} | ${fmtTime(at(0, 19, 30))}` : null,
  }
})

export const getQuiz = (id) => quizzes.find((item) => String(item.id) === String(id)) ?? quizzes[0]

// Selected option per question used when the result / answers screens are opened directly.
export const sampleQuizAnswers = (quiz) =>
  quiz.questions.map((question, index) =>
    index === 1 ? (question.correct + 1) % question.options.length : question.correct,
  )

// ---------------------------------------------------------------- dashboard
const upcomingSeed = [
  { subject: 'Add Math', topic: 'Differentiation: The Chain Rule and Product Rule in Depth', tutor: 'fathi', day: 0, hour: 20 },
  { subject: 'Physics', topic: 'Forces and Newton’s Laws', tutor: 'daniel', day: 1, hour: 19, minute: 30 },
  { subject: 'Chemistry', topic: 'Mole Concept', tutor: 'priya', day: 2, hour: 20, minute: 30 },
  { subject: 'English', topic: 'Essay Writing', tutor: 'hafiz', day: 3, hour: 16 },
  { subject: 'Biology', topic: 'Cell Division', tutor: 'nurul', day: 5, hour: 21 },
]

export const upcomingClasses = upcomingSeed.map((item, index) => ({
  id: index + 1,
  subject: item.subject,
  topic: item.topic,
  tutor: TUTORS[item.tutor].name,
  image: TUTORS[item.tutor].image,
  date: fmtDateTime(at(item.day, item.hour, item.minute)),
}))

export const todoQuizzes = quizzes.slice(0, 6).map((item) => ({
  id: item.id,
  title: item.title,
  subject: item.subject,
  questions: item.questions.length,
  date: `Due ${item.dueDateTime}`,
}))

export const feedbackItems = [
  { id: 1, quizId: 8, tutor: 'Sir Fathi', date: fmtDay(at(-12)), text: 'Good effort! Review Q5 and the discriminant.', score: '67%' },
  { id: 2, quizId: 7, tutor: 'Sir Fathi', date: fmtDay(at(-6)), text: 'Strong work on logarithms. Revise the change of base rule.', score: '83%' },
  { id: 3, quizId: 2, tutor: 'Mr Daniel Lim', date: fmtDay(at(-20)), text: 'Remember to include units in every final answer.', score: '74%' },
  { id: 4, quizId: 4, tutor: 'Ms Nurul Aina', date: fmtDay(at(-26)), text: 'Excellent diagrams. Label the organelles more clearly next time.', score: '91%' },
].map((item) => ({ ...item, title: quizzes.find((entry) => entry.id === item.quizId).title }))

const replayTopics = [
  { subject: 'Add Math', topic: 'Quadratic Functions', tutor: 'fathi', day: -2, hour: 20 },
  { subject: 'Physics', topic: 'Linear Motion', tutor: 'daniel', day: -3, hour: 19, minute: 30 },
  { subject: 'Chemistry', topic: 'Acids, Bases and Salts', tutor: 'priya', day: -4, hour: 20, minute: 30 },
  { subject: 'Biology', topic: 'Photosynthesis and Plant Nutrition', tutor: 'nurul', day: -6, hour: 21 },
  { subject: 'English', topic: 'Summary Writing', tutor: 'hafiz', day: -8, hour: 16 },
]

export const dashboardReplays = replayTopics.map((item, index) => ({
  id: index + 1,
  subject: item.subject,
  topic: item.topic,
  tutor: TUTORS[item.tutor].name,
  date: fmtDateTime(at(item.day, item.hour, item.minute)),
  soon: index === 0,
}))

const logSeed = [
  { day: 0, hour: 20, subject: 'Add Math', topic: 'The Chain Rule', status: 'Live', notes: 3, keys: 2 },
  { day: 1, hour: 19, minute: 30, subject: 'Physics', topic: 'Forces and Newton’s Laws', status: 'Upcoming', notes: 2, keys: 0 },
  { day: -1, hour: 20, minute: 30, subject: 'Chemistry', topic: 'Mole Concept', status: 'Replacement', notes: 4, keys: 1 },
  { day: -2, hour: 20, subject: 'Add Math', topic: 'Quadratic Functions', status: 'Completed', notes: 5, keys: 3 },
  { day: -3, hour: 21, subject: 'Biology', topic: 'Cell Division', status: 'Cancelled', notes: 0, keys: 0 },
  { day: -5, hour: 16, subject: 'English', topic: 'Summary Writing', status: 'Relief', notes: 2, keys: 1 },
]

const logDescriptions = {
  'The Chain Rule': 'Differentiating composite functions with the chain rule, with worked examples from past-year papers.',
  'Forces and Newton’s Laws': 'Balanced and unbalanced forces, free body diagrams and Newton’s three laws of motion.',
  'Mole Concept': 'Relative atomic mass, the mole and Avogadro’s constant, plus calculation drills.',
  'Quadratic Functions': 'Completing the square, the discriminant and sketching graphs of quadratic functions.',
  'Cell Division': 'Mitosis and meiosis: stages, differences and exam-style questions.',
  'Summary Writing': 'Picking out key points and paraphrasing them in your own words.',
}

export const classLog = logSeed.map((item, index) => {
  const date = at(item.day, item.hour, item.minute)
  return {
    id: index + 1,
    day: fmtLogDay(date),
    time: fmtTime(date),
    subject: item.subject,
    topic: item.topic,
    description: logDescriptions[item.topic],
    status: item.status,
    notes: item.notes,
    keys: item.keys,
  }
})

export const logTopicOptions = [...new Set(classLog.map((item) => item.topic))]

export const subjectProgress = [
  { subject: 'Add Math', level: level(4), topicsCovered: '4/10', percent: 40, averageScore: '78%' },
  { subject: 'Physics', level: level(4), topicsCovered: '6/12', percent: 50, averageScore: '71%' },
  { subject: 'Chemistry', level: level(5), topicsCovered: '3/11', percent: 27, averageScore: '85%' },
  { subject: 'English', level: level(3), topicsCovered: '8/10', percent: 80, averageScore: '64%' },
]

export const subscriptionInfo = [
  { id: 1, subject: 'Add Math', tutor: 'Sir Fathi', plan: '6 months', classes: '2 classes / week', renews: fmtLong(at(48)), price: 'RM 240.00', status: 'Active' },
  { id: 2, subject: 'Physics', tutor: 'Mr Daniel Lim', plan: '3 months', classes: '1 class / week', renews: fmtLong(at(12)), price: 'RM 110.00', status: 'Expiring' },
  { id: 3, subject: 'Chemistry', tutor: 'Ms Priya Nair', plan: '12 months', classes: '1 class / week', renews: fmtLong(at(190)), price: 'RM 95.50', status: 'Active' },
  { id: 4, subject: 'English', tutor: 'Mr Hafiz Kamal', plan: '3 months', classes: '1 class / week', renews: fmtLong(at(-9)), price: 'RM 80.00', status: 'Paused' },
]

export const subscriptionStatusStyles = {
  Active: 'bg-green-900 text-green-100',
  Expiring: 'bg-[#523E06] text-yellow-200',
  Paused: 'bg-gray-800 text-gray-75',
}

// ---------------------------------------------------------------- my subject (live class + calendar)
export const liveClass = {
  label: 'Live Classes',
  date: fmtDay(at(0)),
  time: fmtDateTime(at(0, 20)),
  subject: 'Add Math',
  topic: 'Differentiation: Chain Rule',
  tutor: TUTORS.fathi.name,
  image: TUTORS.fathi.image,
}

// Date (YYYY-MM-DD) -> status colour used for the calendar day numbers.
const calendarSeed = [
  [-27, 'Live'], [-24, 'Live'], [-21, 'Combined'], [-19, 'Live'], [-16, 'Cancelled'], [-13, 'Live'],
  [-10, 'Relief'], [-8, 'Live'], [-5, 'Replacement'], [-3, 'Live'], [-1, 'Combined'], [0, 'Live'],
  [2, 'Upcoming'], [4, 'Upcoming'], [7, 'Replacement'], [9, 'Upcoming'], [11, 'Cancelled'],
  [14, 'Upcoming'], [16, 'Relief'], [18, 'Upcoming'], [21, 'Upcoming'], [25, 'Replacement'], [28, 'Upcoming'],
]

export const calendarDayColors = Object.fromEntries(
  calendarSeed.map(([offset, label]) => [toKey(at(offset)), statusInfo(label).color]),
)

// Cards of the "Upcoming Class" row. The footer colour follows the class status.
const upcomingThumbSeed = [
  { subject: 'Add Math', topic: 'Chain Rule', tutor: 'fathi', form: 4, day: 0, hour: 20, status: 'Live' },
  { subject: 'Physics', topic: 'Forces and Newton’s Laws', tutor: 'daniel', form: 4, day: 1, hour: 19, minute: 30, status: 'Upcoming' },
  { subject: 'Chemistry', topic: 'Mole Concept', tutor: 'priya', form: 5, day: 2, hour: 20, minute: 30, status: 'Replacement' },
  { subject: 'English', topic: 'Essay Writing', tutor: 'hafiz', form: 3, day: 3, hour: 16, status: 'Upcoming' },
  { subject: 'Biology', topic: 'Cell Division', tutor: 'nurul', form: 4, day: 5, hour: 21, status: 'Relief' },
  { subject: 'Bahasa Malaysia', topic: 'Karangan Naratif', tutor: 'farah', form: 3, day: 6, hour: 17, status: 'Upcoming' },
  { subject: 'History', topic: 'The Formation of Malaysia', tutor: 'farah', form: 4, day: 8, hour: 18, status: 'Cancelled' },
  { subject: 'Add Math', topic: 'Integration Basics', tutor: 'fathi', form: 4, day: 9, hour: 20, status: 'Combined' },
]

const thumb = (id, seed) => ({
  id,
  subject: seed.subject,
  topic: seed.topic,
  level: level(seed.form),
  tutor: TUTORS[seed.tutor].name,
  image: TUTORS[seed.tutor].image,
  date: fmtDateTime(at(seed.day, seed.hour, seed.minute)),
  status: seed.status,
})

export const upcomingThumbs = upcomingThumbSeed.map((seed, index) => ({
  ...thumb(index + 1, seed),
  footer: statusInfo(seed.status).dot,
}))

export const replayClasses = [
  { subject: 'Add Math', topic: 'Quadratic Functions', tutor: 'fathi', form: 4, day: -2, hour: 20 },
  { subject: 'Physics', topic: 'Linear Motion', tutor: 'daniel', form: 4, day: -3, hour: 19, minute: 30 },
  { subject: 'Chemistry', topic: 'Acids, Bases and Salts', tutor: 'priya', form: 5, day: -4, hour: 20, minute: 30 },
  { subject: 'Biology', topic: 'Photosynthesis', tutor: 'nurul', form: 4, day: -6, hour: 21 },
  { subject: 'English', topic: 'Summary Writing', tutor: 'hafiz', form: 3, day: -8, hour: 16 },
  { subject: 'Bahasa Malaysia', topic: 'Tatabahasa: Imbuhan', tutor: 'farah', form: 3, day: -9, hour: 17 },
  { subject: 'History', topic: 'Nationalism in Southeast Asia and the Road to Independence', tutor: 'farah', form: 4, day: -11, hour: 18 },
  { subject: 'Add Math', topic: 'Simultaneous Equations', tutor: 'fathi', form: 4, day: -13, hour: 20 },
].map((seed, index) => thumb(index + 1, seed))

export const quickStudy = [
  { subject: 'Add Math', topic: 'Differentiation Cheat Sheet', tutor: 'fathi', form: 4, day: -15, hour: 20 },
  { subject: 'Physics', topic: 'Formula Recap', tutor: 'daniel', form: 4, day: -18, hour: 19 },
  { subject: 'Chemistry', topic: 'Periodic Table Trends', tutor: 'priya', form: 5, day: -21, hour: 20 },
  { subject: 'Biology', topic: 'Human Digestion', tutor: 'nurul', form: 4, day: -24, hour: 21 },
  { subject: 'English', topic: 'Tenses in 10 Minutes', tutor: 'hafiz', form: 3, day: -27, hour: 16 },
  { subject: 'History', topic: 'Timeline Revision', tutor: 'farah', form: 4, day: -30, hour: 18 },
].map((seed, index) => thumb(index + 1, seed))

// ---------------------------------------------------------------- class detail (replay / upcoming)
export const classDetail = {
  subject: 'Add Math',
  tutor: TUTORS.fathi.name,
  image: TUTORS.fathi.image,
  date: fmtDateTime(at(-2, 20)),
  replayAvailableUntil: fmtDay(at(12)),
}

export const classTopics = [
  { key: 't1', label: 'Topic 1: Functions' },
  { key: 't2', label: 'Topic 2: Quadratic Functions and Their Graphs' },
  { key: 't3', label: 'Topic 3: Differentiation' },
]

const noteSeed = [
  ['Functions_Summary.pdf', 't1', 'PDF', '0.9 MB', -21],
  ['Quadratic_Worksheet.pdf', 't2', 'PDF', '1.2 MB', -14],
  ['Discriminant_Slides.pptx', 't2', 'PPTX', '3.4 MB', -14],
  ['Graph_Sketching_Guide.pdf', 't2', 'PDF', '2.1 MB', -9],
  ['Differentiation_Notes.pdf', 't3', 'PDF', '1.8 MB', -2],
  ['Chain_Rule_Examples.docx', 't3', 'DOCX', '0.6 MB', -2],
  ['SPM_Past_Year_Answer_Key.pdf', 't3', 'PDF', '1.1 MB', -2],
]

export const studyNotes = noteSeed.map(([file, topic, type, size, day], index) => ({
  id: index + 1,
  file,
  topic,
  type,
  meta: `Class On: ${fmtDateTime(at(day, 20))} | File Type: ${type} - ${size}`,
}))

export const noteTypeOptions = ['PDF', 'PPTX', 'DOCX']

// Quizzes listed under a class (links to the quiz flow by id).
export const classQuizzes = [
  { quizId: 7, set: 'Quiz Set A', topic: 't1' },
  { quizId: 8, set: 'Quiz Set B', topic: 't2' },
  { quizId: 1, set: 'Quiz Set C', topic: 't3' },
  { quizId: 6, set: 'Quiz Set D', topic: 't3' },
].map((item, index) => {
  const quiz = getQuiz(item.quizId)
  return {
    id: index + 1,
    quizId: quiz.id,
    set: item.set,
    topic: item.topic,
    title: quiz.title,
    submitted: quiz.submitted,
    info: quiz.submitted ? `Submitted: ${quiz.submittedOn.split(' | ')[0]}` : `Due: ${quiz.dueDate}`,
    score: quiz.submitted ? `Score: ${quiz.score}%` : null,
  }
})

export const classReplays = [
  { topic: 't3', title: 'Topic 3: Differentiation, Part 2', status: 'Waiting', day: -1, soon: true },
  { topic: 't3', title: 'Topic 3: Differentiation, Part 1', status: 'Completed', day: -2 },
  { topic: 't2', title: 'Topic 2: Completing the Square', status: 'Completed', day: -9 },
  { topic: 't2', title: 'Topic 2: Quadratic Inequalities', status: 'Waiting', day: -14 },
  { topic: 't1', title: 'Topic 1: Composite and Inverse Functions', status: 'Completed', day: -21 },
].map((item, index) => ({ ...item, id: index + 1, date: fmtDay(at(item.day)) }))

export const replayStatusStyles = {
  Waiting: 'bg-[#523E06] text-yellow-200',
  Completed: 'bg-green-900 text-green-100',
}

// ---------------------------------------------------------------- profile
export const studentProfile = {
  fullName: 'Aiman Hakim bin Rahman',
  nric: '080415101234',
  email: 'aiman.hakim@example.com',
  postcode: '43000',
  language: 'English',
}

export const postcodeOptions = ['43000', '47500', '50450', '40150', '81100']

export const activeSubjects = [
  { name: 'Add Math', form: 4, tutor: 'fathi', start: -60, end: 30, replay: 44, progress: 65 },
  { name: 'Physics', form: 4, tutor: 'daniel', start: -45, end: 12, replay: 26, progress: 48 },
  { name: 'Chemistry', form: 5, tutor: 'priya', start: -20, end: 160, replay: 174, progress: 22 },
  { name: 'English', form: 3, tutor: 'hafiz', start: -90, end: 5, replay: 19, progress: 88 },
].map((item, index) => ({
  id: index + 1,
  name: item.name,
  level: level(item.form),
  tutor: TUTORS[item.tutor].name,
  startDate: fmtLong(at(item.start)),
  endDate: fmtLong(at(item.end)),
  replayAccess: fmtDay(at(item.replay)),
  progress: item.progress,
}))

export const expiredSubjects = [
  { name: 'Bahasa Malaysia', form: 3, ago: -18 },
  { name: 'History', form: 4, ago: -47 },
].map((item, index) => ({
  id: index + 1,
  name: item.name,
  level: level(item.form),
  expiredDate: fmtDay(at(item.ago)),
}))

export const newSubjects = [
  { name: 'Biology', form: 4, tutor: 'nurul', start: 7, replay: 14, price: 'RM 95.00', unit: '/ month' },
  { name: 'Add Math', form: 5, tutor: 'fathi', start: 10, replay: 14, price: 'RM 120.00', unit: '/ month' },
  { name: 'Science', form: 2, tutor: 'priya', start: 4, replay: 7, price: 'RM 70.50', unit: '/ month' },
  { name: 'Geography', form: 4, tutor: 'hafiz', start: 14, replay: 30, price: 'RM 62.00', unit: '/ month' },
  { name: 'Mathematics', form: 3, tutor: 'daniel', start: 9, replay: 14, price: 'RM 215.00', unit: '/ term' },
].map((item, index) => ({
  id: index + 1,
  name: item.name,
  level: level(item.form),
  tutor: TUTORS[item.tutor].name,
  image: TUTORS[item.tutor].image,
  info: `Starts ${fmtDay(at(item.start))} | ${item.replay} day replay`,
  price: item.price,
  unit: item.unit,
}))

// ---------------------------------------------------------------- subject enrolment
export const subscriptionTypes = [
  { id: 'normal', title: 'Normal Classes', subtitle: 'Weekly Live Class', icon: '/assets/icons/presentation.svg' },
]

export const enrolmentNotes = [
  {
    title: 'What is “Join Waitlist”?',
    text: "If a class is full, you can still enrol by joining the waitlist. You'll be added automatically when a slot becomes available.",
  },
  {
    title: 'Joining Late? No Problem! (Pro Rated)',
    text: 'Even if you join halfway (Pro Rated), you’ll still get full access to all video recordings, notes, and learning materials from earlier classes.',
  },
]

export const subscriptionIncludes = [
  { icon: '/assets/icons/play.svg', label: 'Weekly Live Classes' },
  { icon: '/assets/icons/folder-solid.svg', label: 'Notes And Materials' },
  { icon: '/assets/icons/playback.svg', label: '14 Days Replay Access' },
  { icon: '/assets/icons/quiz.svg', label: 'Quizzes' },
]

export const classCountOptions = ['1 Class', '2 Classes', '3 Classes', '4 Classes']

export const planOptions = [
  { value: '3', label: '3 month' },
  { value: '6', label: '6 month' },
  { value: '9', label: '9 month' },
  { value: '10', label: '10 month' },
  { value: '11', label: '11 month' },
  { value: '12', label: '12 month', disabled: true },
]

// Monday of the week shown in the enrolment timetable.
const weekStart = at(-((today.getDay() + 6) % 7))

const groupSeed = [
  { subject: 'Add Math', name: 'Group A', tutor: 'fathi', taken: 70, cap: 82, weekday: 3, hour: 20, hours: 2, price: 'RM 123.45', color: '#FFE172' },
  { subject: 'Add Math', name: 'Group B', tutor: 'fathi', taken: 82, cap: 82, weekday: 4, hour: 21, hours: 1.5, price: 'RM 123.45', color: '#FFAD72' },
  { subject: 'Physics', name: 'Group A', tutor: 'daniel', taken: 41, cap: 60, weekday: 1, hour: 19, hours: 2, price: 'RM 110.00', color: '#72B2FF' },
  { subject: 'Chemistry', name: 'Group C', tutor: 'priya', taken: 55, cap: 70, weekday: 2, hour: 20, hours: 2, price: 'RM 95.50', color: '#9CE6B4' },
  { subject: 'English', name: 'Group B', tutor: 'hafiz', taken: 33, cap: 50, weekday: 5, hour: 16, hours: 1.5, price: 'RM 80.00', color: '#D9B8FF', disabled: true },
  { subject: 'Biology', name: 'Group A', tutor: 'nurul', taken: 18, cap: 45, weekday: 6, hour: 14, hours: 2, price: 'RM 99.90', color: '#FF9CB0' },
]

const slotLabel = (weekday, hour) => {
  const wholeHour = Math.floor(hour)
  const minutes = hour % 1 ? '30' : '00'
  return `${weekdays[weekday]}, ${wholeHour % 12 || 12}.${minutes} ${wholeHour < 12 ? 'am' : 'pm'}`
}

export const classGroups = groupSeed.map((seed, index) => {
  const full = seed.taken >= seed.cap
  const start = new Date(weekStart)
  start.setDate(start.getDate() + seed.weekday - 1)
  start.setHours(Math.floor(seed.hour), seed.hour % 1 ? 30 : 0, 0, 0)
  const end = new Date(start.getTime() + seed.hours * 3600000)
  return {
    id: `g${index + 1}`,
    subject: seed.subject,
    name: seed.name,
    students: `${seed.taken} / ${seed.cap}`,
    status: full ? 'Join Waitlist' : 'Available',
    tutor: TUTORS[seed.tutor].name,
    image: TUTORS[seed.tutor].image,
    slot: slotLabel(seed.weekday, seed.hour),
    price: seed.price,
    disabled: seed.disabled ?? false,
    color: seed.color,
    start: toLocalIso(start),
    end: toLocalIso(end),
  }
})

export const subjectFilterOptions = [...new Set(classGroups.map((group) => group.subject))]

export const toTimetableEvent = (group) => ({
  start: group.start,
  end: group.end,
  color: group.color,
  name: group.tutor,
  group: group.name,
  subject: group.subject,
})

export const defaultTimetableGroups = classGroups.filter((group) => !group.disabled).slice(0, 3)

export const timetableWeekStart = toKey(weekStart)

export const subscriptionRows = [
  { label: 'Type', value: 'Normal Classes' },
  { label: 'Level', value: 'Form 4' },
  { label: 'Duration', value: '9 month', editable: true },
  { label: 'Classes', value: '3 Classes per week' },
]

const billingStart = new Date(today.getFullYear(), today.getMonth(), 1)
const billingEnd = new Date(today.getFullYear(), today.getMonth() + 8, 1)

export const proRatedRows = [
  { label: 'Selected Plan', value: '12 months' },
  { label: 'Actual Billed', value: '9 months' },
  { label: 'Billing Period', value: `${months[billingStart.getMonth()]} ${billingStart.getFullYear()} - ${months[billingEnd.getMonth()]} ${billingEnd.getFullYear()}` },
]

export const paymentLines = [
  { label: 'Add Math (Group A) x 9 months', amount: 123.45 },
  { label: 'Physics (Group A) x 9 months', amount: 110 },
  { label: 'Chemistry (Group C) x 9 months', amount: 95.5 },
  { label: 'Voucher NOVA10', amount: -32.9 },
]

export const formatMoney = (value) => `RM ${value < 0 ? '-' : ''}${Math.abs(value).toFixed(2)}`
export const paymentTotal = formatMoney(paymentLines.reduce((sum, line) => sum + line.amount, 0))
export const subscriptionTotal = paymentTotal

// ---------------------------------------------------------------- timetable details
export const timetableCard = { tutor: TUTORS.fathi.name, subject: 'Add Math', group: 'Group A' }

export const paymentHistory = Array.from({ length: 9 }, (_, i) => {
  const date = new Date(today.getFullYear(), today.getMonth() - 6 + i, 1)
  const amounts = ['RM 123.45', 'RM 123.45', 'RM 123.45', 'RM 98.76', 'RM 123.45', 'RM 123.45', 'RM 123.45', 'RM 123.45', 'RM 123.45']
  return {
    no: i + 1,
    month: `${months[date.getMonth()]} ${date.getFullYear()}`,
    subject: 'Add Math',
    amount: amounts[i],
    status: i <= 6 ? 'Paid' : 'Upcoming',
  }
})

export const subjectRating = { rate: '4.7', stars: 5, totalReviews: '129 users' }

export const reviews = [
  { name: 'Aina Sofea', role: 'Student - Form 4', stars: 5, text: 'Sir Fathi explains the chain rule so clearly. My Add Math grade went up from C to A-!' },
  { name: 'Marcus Tan', role: 'Student - Form 5', stars: 4, text: 'Very helpful notes and the replays are great for revision before exams.' },
  { name: 'Nur Izzati', role: 'Student - Form 4', stars: 5, text: 'Best class ever!' },
  { name: 'Ravi Kumar', role: 'Student - Form 4', stars: 3, text: 'Good content but the class sometimes runs a little late.' },
  { name: 'Siti Aisyah', role: 'Student - Form 5', stars: 4, text: 'Love the weekly quizzes. They keep me on track.' },
  { name: 'Jason Lee', role: 'Student - Form 4', stars: 5, text: 'Patient tutor who never makes you feel silly for asking questions.' },
].map((item, index) => ({ id: index + 1, ...item }))
