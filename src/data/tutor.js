// Dummy data for the tutor portal. Replace with API calls when a backend exists.
// Dates are built relative to today so the demo never goes stale.

export const tutorHome = '/tutor/dashboard'

// ---- Date helpers ----------------------------------------------------------

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const daysFromToday = (offset) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + offset)
  return date
}

const pad = (n) => String(n).padStart(2, '0')
export const toDateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
export const parseDateKey = (key) => {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}
const isoDate = (offset) => toDateKey(daysFromToday(offset))
const short = (offset) => {
  const d = daysFromToday(offset)
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`
}
const medium = (offset) => {
  const d = daysFromToday(offset)
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}
const withWeekday = (offset) => {
  const d = daysFromToday(offset)
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}
const stamp = (offset, time) => `${short(offset)} ${time}`

export const formatLongDate = (date) =>
  `${WEEKDAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`

// ---- Shared options --------------------------------------------------------

export const subjectInfo = {
  name: 'Add Math',
  image: '/assets/images/sample/image-1.svg',
}

export const subjectOptions = ['Add Math', 'Physics', 'Chemistry', 'Biology', 'English', 'Bahasa Melayu', 'History']
export const formOptions = ['1', '2', '3', '4', '5']
export const groupOptions = ['Group A', 'Group B', 'Group C', 'Group D', 'Group E']
export const topicOptions = [
  'Differentiation Long Long Topic Name Long Topic Name Here',
  'Integration Basics',
  'Quadratic Functions',
  'Simultaneous Equations',
  'Progressions',
  'Coordinate Geometry',
  'Vectors',
  'Linear Law',
  'Indices And Logarithms',
  'Trigonometric Functions',
]
export const performanceTypeOptions = ['Quiz Score', 'Attendance', 'Replay Views']
export const estimatedTimeOptions = ['15 minutes', '30 minutes', '45 minutes', '60 minutes']
export const attemptOptions = ['1', '2', '3', '5', '10']
export const autoMarkOptions = ['Yes', 'No']
export const answerTypeOptions = [
  { value: 'single', label: 'Single Choice' },
  { value: 'multiple', label: 'Multiple Choice' },
]
export const answerPointOptions = ['1', '2', '3', '4', '5']

export const monthOptions = MONTHS

// ---- Dashboard -------------------------------------------------------------

export const classStatuses = [
  { key: 'live', label: 'Live', dot: 'bg-green-100', text: 'text-green-100', pill: 'bg-green-100 text-black', color: '#28B700' },
  { key: 'upcoming', label: 'Upcoming', dot: 'bg-blue-200', text: 'text-blue-200', pill: 'bg-blue-200 text-black', color: '#13EFD9' },
  { key: 'completed', label: 'Completed', dot: 'bg-white', text: 'text-white', pill: 'bg-white text-black', color: '#FFFFFF' },
  { key: 'cancelled', label: 'Cancelled', dot: 'bg-red-100', text: 'text-red-100', pill: 'bg-red-100 text-white', color: '#B70000' },
  { key: 'none', label: 'No Class', dot: 'bg-[#424242]', text: 'text-[#424242]', pill: 'bg-[#424242] text-white', color: '#424242' },
]

export const statusByKey = Object.fromEntries(classStatuses.map((status) => [status.key, status]))

// Scheduled sessions: `offset` is the number of days from today, `groupId` points at classGroups (ids 1-7 are the Add Math groups).
const rawClassEvents = [
  { offset: -19, subject: 'Add Math', groupId: 1, time: '8:00 PM', topic: 'Quadratic Functions' },
  { offset: -17, subject: 'Physics', groupId: 8, time: '5:30 PM', topic: 'Forces And Motion' },
  { offset: -14, subject: 'Chemistry', groupId: 9, time: '9:00 AM', topic: 'Periodic Table Trends', cancelled: true },
  { offset: -12, subject: 'Add Math', groupId: 2, time: '8:00 PM', topic: 'Simultaneous Equations' },
  { offset: -9, subject: 'Biology', groupId: 10, time: '4:00 PM', topic: 'Cell Division' },
  { offset: -6, subject: 'English', groupId: 11, time: '7:30 PM', topic: 'Essay Writing: Narrative And Descriptive Techniques For SPM' },
  { offset: -5, subject: 'Add Math', groupId: 3, time: '8:00 PM', topic: 'Progressions' },
  { offset: -3, subject: 'Bahasa Melayu', groupId: 12, time: '6:00 PM', topic: 'Karangan Berformat' },
  { offset: -2, subject: 'Physics', groupId: 8, time: '5:30 PM', topic: 'Work, Energy And Power', cancelled: true },
  { offset: 0, subject: 'Add Math', groupId: 1, time: '8:00 PM', topic: 'Differentiation Long Long Topic Name Long Topic Name Here' },
  { offset: 0, subject: 'Chemistry', groupId: 9, time: '10:30 AM', topic: 'Mole Concept' },
  { offset: 1, subject: 'History', groupId: 13, time: '3:00 PM', topic: 'Nationalism In Southeast Asia' },
  { offset: 2, subject: 'Add Math', groupId: 4, time: '8:30 PM', topic: 'Coordinate Geometry' },
  { offset: 4, subject: 'Physics', groupId: 8, time: '5:30 PM', topic: 'Waves' },
  { offset: 4, subject: 'Biology', groupId: 10, time: '7:00 PM', topic: 'Photosynthesis' },
  { offset: 7, subject: 'Add Math', groupId: 2, time: '8:00 PM', topic: 'Vectors' },
  { offset: 9, subject: 'English', groupId: 11, time: '7:30 PM', topic: 'Literature: Short Story Analysis' },
  { offset: 11, subject: 'Chemistry', groupId: 9, time: '9:00 AM', topic: 'Acids, Bases And Salts' },
  { offset: 14, subject: 'Add Math', groupId: 5, time: '8:00 PM', topic: 'Linear Law' },
  { offset: 18, subject: 'History', groupId: 13, time: '3:00 PM', topic: 'The Cold War' },
]

const groupLabels = {
  1: ['Group A', 'Form 4'], 2: ['Group B', 'Form 4'], 3: ['Group C', 'Form 5'], 4: ['Group D', 'Form 5'], 5: ['Group E', 'Form 3'],
  8: ['Group A', 'Form 4'], 9: ['Group B', 'Form 5'], 10: ['Group C', 'Form 4'], 11: ['Group A', 'Form 5'],
  12: ['Group D', 'Form 3'], 13: ['Group E', 'Form 4'],
}

export const classEvents = rawClassEvents.map((event, index) => {
  const [group, form] = groupLabels[event.groupId]
  let status = 'upcoming'
  if (event.cancelled) status = 'cancelled'
  else if (event.offset < 0) status = 'completed'
  else if (event.offset === 0) status = 'live'
  return {
    id: index + 1,
    subject: event.subject,
    groupId: event.groupId,
    group,
    form,
    status,
    topic: event.topic,
    time: `${short(event.offset)} · ${event.time}`,
    dateKey: isoDate(event.offset),
    viewTo: event.groupId <= 7 ? `/tutor/classes/${event.groupId}` : '/tutor/classes',
  }
})

export const manageActions = [
  { key: 'replay', icon: '/assets/icons/video-upload.svg', label: 'Upload Replay Video', to: '/tutor/upload-replay' },
  { key: 'notes', icon: '/assets/icons/archive.svg', label: 'Upload Study Notes And Reference Materials', to: '/tutor/upload-notes' },
  { key: 'quiz', icon: '/assets/icons/notification.svg', label: 'Create Quizzes', to: '/tutor/create-quiz' },
]

// ---- All classes -----------------------------------------------------------

// Add Math groups are ids 1-7 (the tutor's main subject); the rest only appear on the calendar.
const groupSeed = [
  { group: 'Group A', form: 4, totalStudents: 28, topic: 'Differentiation Long Long Topic Name Long Topic Name Here', replay: [-1, '8:45 PM'], notes: [-2, '4:10 PM'], quiz: [-3, '9:30 AM'] },
  { group: 'Group B', form: 4, totalStudents: 34, topic: 'Simultaneous Equations', replay: [-12, '10:00 PM'], notes: [-13, '6:20 PM'], quiz: [-11, '7:00 PM'] },
  { group: 'Group C', form: 5, totalStudents: 19, topic: 'Progressions', replay: [-5, '9:30 PM'], notes: [-6, '11:15 AM'], quiz: [-4, '5:00 PM'] },
  { group: 'Group D', form: 5, totalStudents: 41, topic: 'Coordinate Geometry', replay: [-8, '8:15 PM'], notes: [-9, '2:40 PM'], quiz: [-7, '8:00 PM'] },
  { group: 'Group E', form: 3, totalStudents: 23, topic: 'Linear Law', replay: [-16, '7:50 PM'], notes: [-15, '1:05 PM'], quiz: [-14, '3:30 PM'] },
  { group: 'Group F', form: 2, totalStudents: 16, topic: 'Algebraic Expressions', replay: [-21, '6:00 PM'], notes: [-22, '10:25 AM'], quiz: [-20, '4:45 PM'] },
  { group: 'Group G', form: 1, totalStudents: 12, topic: 'Integration Basics', replay: [-30, '9:00 PM'], notes: [-31, '12:00 PM'], quiz: [-29, '6:15 PM'] },
]

export const classGroups = groupSeed.map((seed, index) => ({
  id: index + 1,
  group: seed.group,
  form: seed.form,
  totalStudents: seed.totalStudents,
  latestTopic: seed.topic,
  replayDate: stamp(...seed.replay),
  notesDate: stamp(...seed.notes),
  quizDate: stamp(...seed.quiz),
  liveUrl: `https://example.com/j/${8412093350 + index * 7391}?pwd=${['kP2xQ9', 'a7TzW1', 'mN4vB8', 'Rt6yH3', 'zD0cL5', 'Xw8sF2', 'gJ1eU7'][index]}`,
}))

const topicPool = [
  'Differentiation Long Long Topic Name Long Topic Name Here',
  'Quadratic Functions',
  'Simultaneous Equations',
  'Progressions',
  'Indices And Logarithms',
  'Coordinate Geometry',
  'Vectors',
  'Linear Law',
  'Trigonometric Functions',
]

// Topic rows of one class group; a few topics have no live session scheduled yet.
export function getClassTopics(groupId) {
  const group = classGroups.find((item) => item.id === groupId) ?? classGroups[0]
  return Array.from({ length: 6 + (group.id % 3) }, (_, index) => {
    const scheduled = (index + group.id) % 4 !== 3
    const base = -4 - index * 6 - group.id
    return {
      id: index + 1,
      topic: topicPool[(index + group.id) % topicPool.length],
      replayDate: stamp(base, ['6:00 PM', '8:30 PM', '9:15 PM', '7:45 PM'][index % 4]),
      notesDate: stamp(base - 1, ['10:20 AM', '3:05 PM', '5:40 PM'][index % 3]),
      quizDate: stamp(base + 1, ['4:30 PM', '8:00 PM', '11:00 AM'][index % 3]),
      liveUrl: scheduled ? `https://example.com/j/${5530918200 + group.id * 311 + index * 97}?pwd=t${index}Qz${group.id}k` : '-',
      scheduleDate: scheduled ? withWeekday(base - 1) : '-',
    }
  })
}

export const getClassGroup = (id) => classGroups.find((item) => item.id === Number(id)) ?? classGroups[0]

// ---- Students --------------------------------------------------------------

const studentSeed = [
  { name: 'Aiman Hakim bin Rosli', form: 4, group: 'Group A', quiz: 86, attendance: 100, replay: 92, remarks: 'Excellent progress' },
  { name: 'Nur Aisyah Binti Kamaruddin Long Long Name Name Long Long Name', form: 4, group: 'Group B', quiz: 64, attendance: 88, replay: 70, remarks: 'Needs practice' },
  { name: 'Tan Wei Jie', form: 5, group: 'Group C', quiz: 92, attendance: 96, replay: 100, remarks: 'Top of class' },
  { name: 'Priya Nair', form: 4, group: 'Group A', quiz: 73, attendance: 80, replay: 55, remarks: 'Weak in integration' },
  { name: 'Daniel Lim', form: 5, group: 'Group D', quiz: 58, attendance: 72, replay: 40, remarks: 'Often absent' },
  { name: 'Siti Mariam Zulkifli', form: 3, group: 'Group E', quiz: 81, attendance: 94, replay: 85, remarks: '-' },
  { name: 'Arjun Menon', form: 5, group: 'Group D', quiz: 69, attendance: 90, replay: 63, remarks: 'Improving steadily' },
  { name: 'Chloe Ong', form: 4, group: 'Group B', quiz: 95, attendance: 100, replay: 98, remarks: 'Ready for harder tasks' },
]

export const studentPerformance = studentSeed.map((seed, index) => ({
  id: index + 1,
  name: seed.name,
  form: seed.form,
  group: seed.group,
  quizScore: seed.quiz,
  attendance: seed.attendance,
  replayViews: seed.replay,
  remarks: seed.remarks,
}))

export const getStudent = (id) => studentPerformance.find((item) => item.id === Number(id)) ?? studentPerformance[0]

// Deterministic per student, so the same student always shows the same scores.
export function getStudentScores(studentId) {
  const student = getStudent(studentId)
  return Array.from({ length: 6 }, (_, index) => {
    const seed = student.id * 7 + index * 13
    const absent = student.attendance < 80 && index === 2
    const sessionCount = index === 0 ? 2 : 1
    return {
      id: index + 1,
      topic: topicPool[(index + student.id) % topicPool.length],
      sessions: Array.from({ length: sessionCount }, (_, s) => ({
        quiz: absent ? '-' : `${Math.min(100, Math.max(35, student.quizScore + ((seed + s * 11) % 21) - 10))}%`,
        attendance: absent || (student.attendance < 90 && (seed + s) % 5 === 0) ? 'Absent' : 'Attend',
        replay: `${Math.min(100, Math.max(0, student.replayViews + ((seed + s * 5) % 25) - 12))}%`,
        remarks: ['-', 'Good effort', 'Revise formulas', '-', 'Late submission', 'Well done'][(seed + s) % 6],
      })),
    }
  })
}

export const getStudentOverview = (studentId) => {
  const student = getStudent(studentId)
  return [
    { label: 'Quiz Scores', icon: '/assets/icons/quiz.svg', iconClass: 'w-15', value: `${student.quizScore}%` },
    { label: 'Attendance', icon: '/assets/icons/student.svg', iconClass: 'w-10', value: `${student.attendance}%` },
    { label: 'Replay Views', icon: '/assets/icons/playback.svg', iconClass: 'w-10', value: `${student.replayViews}%` },
  ]
}

const average = (key) => Math.round(studentPerformance.reduce((sum, item) => sum + item[key], 0) / studentPerformance.length)

export const performanceOverview = [
  { label: 'Average Quiz Score:', value: `${average('quizScore')}%` },
  { label: 'Average Attendance:', value: `${average('attendance')}%` },
  { label: 'Replay Views:', value: `${average('replayViews')}%` },
]

// ---- Students subscription -------------------------------------------------

export const subscriptionStatusClass = {
  Active: 'text-green-100',
  'Expiring Soon': 'text-[#FDBA10]',
  Expired: 'text-red-100',
}

const planSeed = [
  { plan: '12 Month', start: -120 },
  { plan: '3 Month', start: -80 },
  { plan: '6 Month', start: -40 },
  { plan: '1 Month', start: -25 },
  { plan: '3 Month', start: -200 },
  { plan: '6 Month', start: -250 },
  { plan: '6 Month', start: -170 },
  { plan: '1 Month', start: -3 },
]
const planMonths = { '1 Month': 1, '3 Month': 3, '6 Month': 6, '12 Month': 12 }

const statusFor = (endOffset) => {
  if (endOffset < 0) return 'Expired'
  return endOffset <= 14 ? 'Expiring Soon' : 'Active'
}

export const studentSubscriptions = studentPerformance.map((student, index) => {
  const { plan, start } = planSeed[index]
  const end = start + planMonths[plan] * 30
  return {
    id: student.id,
    name: student.name,
    form: student.form,
    group: student.group,
    plan,
    startDate: medium(start),
    endDate: medium(end),
    status: statusFor(end),
  }
})

const countStatus = (status) => studentSubscriptions.filter((item) => item.status === status).length

export const subscriptionOverview = {
  total: studentSubscriptions.length,
  stats: [
    { label: 'Active:', value: countStatus('Active'), className: 'text-green-100' },
    { label: 'Expired:', value: countStatus('Expired'), className: 'text-red-100' },
    { label: 'Expiring Soon:', value: countStatus('Expiring Soon'), className: 'text-[#FDBA10]' },
  ],
}

const paymentMethods = ['FPX', 'Credit Card', 'Online Banking', 'E-Wallet']

export function getSubscriptionHistory(studentId) {
  const student = getStudent(studentId)
  const current = planSeed[student.id - 1]
  const count = 2 + (student.id % 3)
  let start = current.start
  return Array.from({ length: count }, (_, index) => {
    const plan = index === 0 ? current.plan : ['3 Month', '1 Month', '6 Month'][(student.id + index) % 3]
    const entry = {
      id: index + 1,
      plan,
      startDate: medium(start),
      endDate: medium(start + planMonths[plan] * 30),
      payment: paymentMethods[(student.id + index) % paymentMethods.length],
    }
    start -= planMonths[plan] * 30 + 2
    return entry
  })
}

// ---- Forms (schedule / uploads / quiz) ------------------------------------

export const emptySchedule = {
  topic: '',
  form: '',
  group: '',
  date: '',
  time: '',
  zoomUrl: '',
}

export const filledSchedule = {
  topic: 'Integration Basics',
  form: '4',
  group: 'Group B',
  date: isoDate(3),
  time: '20:00',
  zoomUrl: 'https://example.com/j/8412093350?pwd=kP2xQ9a7TzW1mN4v',
}

export const emptyMaterial = { topic: '', form: '', group: '' }
export const filledMaterial = { topic: topicOptions[1], form: '4', group: 'Group B' }

export const emptyReplay = { form: '', group: '', topic: '', startDate: '' }

// Already uploaded files shown on the edit screens ({ name, size, type } like a File).
export const existingNotes = [
  { name: 'integration-basics-notes.pdf', size: 1843200, type: 'application/pdf' },
  { name: 'worked-examples-set-2.pdf', size: 654336, type: 'application/pdf' },
  { name: 'formula-sheet.png', size: 218112, type: 'image/png' },
]
export const existingScheduleFiles = [{ name: 'class-outline.docx', size: 48230, type: 'application/msword' }]

export const emptyQuizSetup = {
  topic: '',
  form: '',
  group: '',
  startDate: '',
  endDate: '',
  estimatedTime: '',
  attempts: '',
  maxScore: '',
  totalQuestions: '',
  autoMark: 'Yes',
}

export const filledQuizSetup = {
  topic: 'Quadratic Functions',
  form: '4',
  group: 'Group A',
  startDate: isoDate(2),
  endDate: isoDate(9),
  estimatedTime: '30 minutes',
  attempts: '3',
  maxScore: '10',
  totalQuestions: '5',
  autoMark: 'Yes',
}

// Questions of the quiz opened on the edit route.
export const sampleQuiz = [
  { text: 'What is the discriminant of 2x^2 - 5x + 3 = 0?', type: 'single', point: '2', answers: [['1', true], ['-1', false], ['49', false], ['25', false]] },
  { text: 'Which of these are roots of x^2 - 5x + 6 = 0?', type: 'multiple', point: '3', answers: [['x = 2', true], ['x = 3', true], ['x = -2', false], ['x = 6', false]] },
  { text: 'The graph of y = x^2 - 4x + 7 has its minimum point at', type: 'single', point: '2', answers: [['(2, 3)', true], ['(-2, 3)', false], ['(4, 7)', false]] },
  { text: 'Find the range of x for which x^2 - 9 < 0.', type: 'single', point: '1', answers: [['-3 < x < 3', true], ['x < -3 or x > 3', false], ['x < 3', false], ['x > -3', false]] },
  { text: 'If one root of x^2 + kx + 12 = 0 is 3, what is the value of k?', type: 'single', point: '2', answers: [['-7', true], ['7', false], ['-4', false], ['4', false]] },
]

export const sampleQuestionImage = '/assets/images/sample/sample-question.svg'
