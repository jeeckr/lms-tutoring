// Dummy data for the student portal. Everything here is fictional.

export const SAMPLE_IMAGE = '/assets/images/sample/image-1.svg'
export const PERSON_IMAGE = '/assets/images/person-card-example.svg'
export const STUDENT_VECTOR = '/assets/images/student-profile-vector.svg'

const LONG_TOPIC = 'Differentiation Long Long Topic Name Long'

// ---------------------------------------------------------------- dashboard
export const upcomingClasses = [
  { id: 1, subject: 'Add math', topic: LONG_TOPIC, date: '28 Mar · 8:00 PM' },
  { id: 2, subject: 'Add math', topic: LONG_TOPIC, date: '28 Mar · 8:00 PM' },
  { id: 3, subject: 'Add math', topic: LONG_TOPIC, date: '29 Mar · 8:00 PM' },
  { id: 4, subject: 'Add math', topic: LONG_TOPIC, date: '30 Mar · 8:00 PM' },
]

export const todoQuizzes = [
  { id: 1, title: 'Differentiation', date: '28 Mar · 8:00 PM' },
  { id: 2, title: 'Differentiation', date: '28 Mar · 8:00 PM' },
  { id: 3, title: 'Differentiation', date: '28 Mar · 8:00 PM' },
  { id: 4, title: 'Differentiation', date: '28 Mar · 8:00 PM' },
]

export const dashboardReplays = [
  { id: 1, soon: true },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
]

export const logStatusStyles = {
  Live: 'bg-green-900 text-green-100',
  Upcoming: 'bg-teal-900 text-blue-200',
  Replacement: 'bg-green-950 text-yellow-200',
}

const LONG_DESCRIPTION =
  'Differentiation Long Long Topic Name Long Differentiation Long Long Subject Name Long Topic Name Long Subject Name Too...'

export const classLog = [
  { id: 1, day: '28 Mac (Tue)', time: '8.00 PM', subject: 'Add Math', description: LONG_DESCRIPTION, status: 'Live' },
  { id: 2, day: '28 Mac (Tue)', time: '8.00 PM', subject: 'Add Math', description: LONG_DESCRIPTION, status: 'Upcoming' },
  { id: 3, day: '28 Mac (Tue)', time: '8.00 PM', subject: 'Add Math', description: LONG_DESCRIPTION, status: 'Replacement' },
]

export const subjectProgress = {
  level: 'Form 2 (2025)',
  subject: 'Add Math',
  topicsCovered: '4/10',
  percent: 30,
  averageScore: '78%',
}

// ---------------------------------------------------------------- my subject (live class + calendar)
export const liveClass = {
  label: 'Live Classes',
  date: '24 Jun',
  time: '28 Mar · 8:00 PM',
  subject: 'Add math',
  topic: LONG_TOPIC,
  tutor: 'Sir Fathi',
}

export const classStatuses = [
  { label: 'Live', dot: 'bg-green-100', text: 'text-green-100', color: '#28B700' },
  { label: 'Upcoming', dot: 'bg-blue-200', text: 'text-blue-200', color: '#13EFD9' },
  { label: 'Cancelled', dot: 'bg-red-100', text: 'text-red-100', color: '#B70000' },
  { label: 'Combined', dot: 'bg-purple-100', text: 'text-purple-100', color: '#CD1AFF' },
  { label: 'Replacement', dot: 'bg-yellow-200', text: 'text-yellow-200', color: '#E8E113' },
  { label: 'Relief', dot: 'bg-white', text: 'text-white', color: 'white' },
]

// Date (YYYY-MM-DD) -> status colour used for the calendar day numbers.
export const calendarDayColors = {
  '2025-09-01': '#28B700',
  '2025-09-02': '#28B700',
  '2025-09-10': '#CD1AFF',
  '2025-09-11': 'white',
  '2025-09-14': '#B70000',
  '2025-09-16': '#28B700',
  '2025-09-18': '#28B700',
  '2025-09-24': '#28B700',
  '2025-09-25': '#13EFD9',
  '2025-09-29': '#13EFD9',
  '2025-09-30': '#E8E113',
}

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// footer colour of each thumbnail card in the "Upcoming Class" row
const thumb = (id, extra) => ({ id, level: 'Form 2 (2025)', tutor: 'Sir Fathi', date: '28 Mar · 8:00 PM', ...extra })

export const upcomingThumbs = [
  thumb(1, { footer: 'bg-blue-200' }),
  thumb(2, { footer: 'bg-yellow-200' }),
  thumb(3, { footer: 'bg-fuchsia-600' }),
  thumb(4, { footer: 'bg-white' }),
  thumb(5, { footer: 'bg-red-100' }),
  thumb(6, { footer: 'bg-red-100' }),
]
export const replayClasses = Array.from({ length: 12 }, (_, i) => thumb(i + 1))
export const quickStudy = Array.from({ length: 6 }, (_, i) => thumb(i + 1))

// ---------------------------------------------------------------- class detail (replay / upcoming)
export const classDetail = {
  subject: 'Add Math',
  topicFilter: 'Topic 2: Long Long Topic Name Here',
  date: '28 Mar · 8:00 PM',
  notesTotal: 12,
  replayAvailableUntil: '25 July',
}

export const studyNotes = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  file: 'Differentiation_Notes.pdf',
  meta: 'Class On: 28 Mar · 8:00 PM | File Type: PDF - 1.2mb',
}))

export const classQuizzes = [
  { id: 1, set: 'Quiz Set A', title: 'Differentiation - Set A', submitted: true, info: 'Submitted: 28 Mar', score: 'Score: 78%' },
  { id: 2, set: 'Quiz Set A', title: 'Differentiation - Set A', submitted: false, info: 'Due: 28 Mar' },
  { id: 3, set: 'Quiz Set A', title: 'Differentiation - Set A', submitted: false, info: 'Due: 28 Mar' },
  { id: 4, set: 'Quiz Set A', title: 'Differentiation - Set A', submitted: false, info: 'Due: 28 Mar' },
]

export const classReplays = [
  { id: 1, topic: 'Topic 1: Differentiation', status: 'Waiting', date: '6 May', soon: true },
  { id: 2, topic: 'Topic 2: Differentiation', status: 'Completed', date: '6 May' },
]

export const replayStatusStyles = {
  Waiting: 'bg-[#523E06] text-yellow-200',
  Completed: 'bg-green-900 text-green-100',
}

// ---------------------------------------------------------------- quiz
export const quiz = {
  subject: 'Add Math',
  level: 'Form 2 (2025)',
  title:
    'Topic Name Here Long Long Topic Name Quiz Name Quiz Topic Name Here Long Long Topic Name Quiz Name Quiz',
  dueDate: '20 Jun',
  attemptsLeft: 2,
  estimatedTime: '15 mins',
  feedback: 'Good effort! Review Q5.',
  submittedOn: '18 Jun | 11.00 AM',
}

const QUESTION_TEXT =
  'Question text here long long text question here with some description or text long long here text here with this second line. Long long text here'

// every question has 4 options; `correct` is the index of the right one
export const quizQuestions = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  text: QUESTION_TEXT,
  options: [
    'First answer first line answer',
    'Second answer first line answer',
    'Third answer first line answer',
    'Fourth answer first line answer',
  ],
  correct: i % 4,
}))

// ---------------------------------------------------------------- profile
export const studentProfile = {
  fullName: 'Aiman Hakim bin Rahman',
  nric: '000000000000',
  email: 'student@example.com',
  postcode: '43000',
  language: 'English',
}

export const activeSubjects = Array.from({ length: 4 }, (_, i) => ({
  id: i + 1,
  name: 'Add Math',
  level: 'Form 2 (2025)',
  tutor: 'Sir Fathi',
  startDate: '1 July 2025',
  endDate: '30 Sep 2025',
  replayAccess: '15 July',
  progress: 65,
}))

export const expiredSubjects = Array.from({ length: 2 }, (_, i) => ({
  id: i + 1,
  name: 'Add Math',
  level: 'Form 2 (2025)',
  expiredDate: '15 July',
}))

export const newSubjects = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  name: 'Add Math',
  level: 'Form 2 (2025)',
  tutor: 'Sir Fathi',
  info: 'Start Aug 5 | 14 day replay',
  price: 'RM123.45',
  unit: '/ month',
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

export const classCountOptions = ['2 Classes', '4 Classes', '6 Classes']

export const planOptions = [
  { value: '3', label: '3 month' },
  { value: '6', label: '6 month' },
  { value: '9', label: '9 month' },
  { value: '10', label: '10 month' },
  { value: '11', label: '11 month' },
  { value: '12', label: '12 month', disabled: true },
]

export const subjectFilterOptions = ['Subject', 'Add Math', 'Science']

export const classGroups = [
  { id: 'g1', name: 'Group A', students: '70 / 82', status: 'Available', tutor: 'Sir Fathi', slot: 'Wed, 9.00 pm', price: 'RM123.45' },
  { id: 'g2', name: 'Group B', students: '82 / 82', status: 'Join Waitlist', tutor: 'Sir Fathi', slot: 'Thu, 9.00 pm', price: 'RM123.45' },
  { id: 'g3', name: 'Group C', students: '60 / 82', status: 'Available', tutor: 'Sir Fathi', slot: 'Fri, 9.00 pm', price: 'RM123.45', disabled: true },
]

export const timetableEvents = [
  { start: '2025-09-01T04:30:00', end: '2025-09-01T07:30:00', color: '#FFE172', name: 'Sir Fathi', group: 'Group A', subject: 'Add Math' },
  { start: '2025-09-02T06:00:00', end: '2025-09-02T09:30:00', color: '#FFAD72', name: 'Sir Fathi', group: 'Group A', subject: 'Add Math' },
  { start: '2025-09-05T09:00:00', end: '2025-09-05T12:30:00', color: '#72B2FF', name: 'Sir Fathi', group: 'Group A', subject: 'Add Math' },
]

export const subscriptionRows = [
  { label: 'Type', value: 'Normal Classes' },
  { label: 'Level', value: 'Form 5' },
  { label: 'Duration', value: '3 month', editable: true },
  { label: 'Classes', value: '6 Classes per week' },
]

export const proRatedRows = [
  { label: 'Selected Plan', value: '12 months' },
  { label: 'Actual Billed', value: '9 months' },
  { label: 'Billing Period', value: 'Jan- Dec 2026' },
]

export const subscriptionTotal = 'RM123.45'

export const paymentLines = [
  { label: 'Price per class', amount: 'RM123.45' },
  { label: 'Price per class', amount: 'RM123.45' },
  { label: 'Price per class', amount: 'RM123.45' },
  { label: 'Voucher 3', amount: 'RM123.45' },
]

export const paymentTotal = 'RM123.45'

// ---------------------------------------------------------------- timetable details
export const timetableCard = { tutor: 'Sir Fathi', subject: 'Add Math', group: 'Group A' }

export const paymentHistory = [
  { no: 1, month: 'Jan', subject: 'Add Math' },
  { no: 2, month: 'Feb', subject: 'Bahasa Malaysia' },
  { no: 3, month: 'Mac', subject: 'Math' },
  { no: 4, month: 'Apr', subject: 'English' },
  { no: 5, month: 'May', subject: 'Add Math' },
  { no: 6, month: 'Jun', subject: 'Bahasa Malaysia' },
  { no: 7, month: 'Jul', subject: 'Math' },
  { no: 8, month: 'Aug', subject: 'Math' },
  { no: 9, month: 'Sep', subject: 'Math' },
  { no: 10, month: 'Oct', subject: 'Math' },
  { no: 11, month: 'Nov', subject: 'Math' },
  { no: 12, month: 'Dec', subject: 'Math' },
]

export const subjectRating = { rate: '4.9', stars: 4, totalReviews: '129 user' }

export const reviews = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  name: 'Aina Sofea',
  role: 'Student - Form 4',
  stars: 5,
  text: 'Best Class EVER!!!!!!!',
}))

// Selected option per question used when the result / answers screens are opened directly.
export const sampleQuizAnswers = quizQuestions.map((question) =>
  question.id === 5 ? (question.correct + 1) % question.options.length : question.correct,
)
