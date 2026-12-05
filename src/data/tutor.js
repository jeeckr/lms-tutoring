// Dummy data for the tutor portal. Replace with API calls when a backend exists.

export const tutorHome = '/tutor/dashboard'

export const subjectInfo = {
  name: 'Add math',
  image: '/assets/images/sample/image-1.svg',
}

export const subjectOptions = ['Add Math', 'Physics', 'Chemistry']
export const formOptions = ['1', '2', '3', '4', '5']
export const groupOptions = ['Group A', 'Group B', 'Group C', 'Group D', 'Group E']
export const topicOptions = [
  'Differentiation Long Long Topic Name Long',
  'Integration Basics',
  'Quadratic Functions',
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

export const monthOptions = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

// ---- Dashboard -------------------------------------------------------------

export const classStatuses = [
  { key: 'live', label: 'Live', dot: 'bg-green-100', text: 'text-green-100', color: '#28B700' },
  { key: 'upcoming', label: 'Upcoming', dot: 'bg-blue-200', text: 'text-blue-200', color: '#13EFD9' },
  { key: 'completed', label: 'Completed', dot: 'bg-white', text: 'text-white', color: '#FFFFFF' },
  { key: 'cancelled', label: 'Cancelled', dot: 'bg-red-100', text: 'text-red-100', color: '#B70000' },
  { key: 'none', label: 'No Class', dot: 'bg-[#424242]', text: 'text-[#424242]', color: '#424242' },
]

// Day of month -> class status (applied to whichever month the calendar shows).
export const calendarDayStatus = {
  1: 'live',
  2: 'live',
  10: 'upcoming',
  11: 'completed',
  14: 'cancelled',
  16: 'live',
  18: 'live',
  24: 'live',
  25: 'upcoming',
  30: 'upcoming',
}

export const classDetailsDate = '24 Jun 2025'

export const classDetails = [
  { id: 1, group: 'Group A', status: 'Live', form: 'Form 4', time: '28 Mar · 8:00 PM', topic: 'Topic: Differentiation Long Long T...' },
  { id: 2, group: 'Group A', status: 'Live', form: 'Form 4', time: '28 Mar · 8:00 PM', topic: 'Topic: Differentiation Long Long T...' },
]

export const manageActions = [
  { key: 'replay', icon: '/assets/icons/video-upload.svg', label: 'Upload Replay Video', to: '/tutor/upload-replay' },
  { key: 'notes', icon: '/assets/icons/archive.svg', label: 'Upload Study Notes And Reference Materials', to: '/tutor/upload-notes' },
  { key: 'quiz', icon: '/assets/icons/notification.svg', label: 'Create Quizzes', to: '/tutor/create-quiz' },
]

export const performanceOverview = [
  { label: 'Average Quiz Score:', value: '78%' },
  { label: 'Average Attendance:', value: '78%' },
  { label: 'Replay Views:', value: '78%' },
]

export const subscriptionOverview = {
  total: 234,
  stats: [
    { label: 'Active:', value: 230, className: 'text-green-100' },
    { label: 'Expired:', value: 3, className: 'text-red-100' },
    { label: 'Expiring Soon:', value: 1, className: 'text-[#FDBA10]' },
  ],
}

// ---- All classes -----------------------------------------------------------

const classGroupNames = ['Group A', 'Group B', 'Group C', 'Group D', 'Group E', 'Group C', 'Group A', 'Group B', 'Group C', 'Group C']

export const classGroups = classGroupNames.map((group, index) => ({
  id: index + 1,
  group,
  totalStudents: 80,
  latestTopic: 'Topic Name Here Long Topic Na...',
  replayDate: '12 Jun 6:00 PM',
  notesDate: '12 Jun 6:00 PM',
  quizDate: '12 Jun 6:00 PM',
  liveUrl: 'https://example.com/j/1234567890?pwd=abcd123...',
}))

export const classSummary = { group: 'Group A', form: 2, totalStudents: 80 }

const topicRow = (id, hasSchedule = true) => ({
  id,
  topic: 'Topic Name Here Long Topic Na...',
  replayDate: '12 Jun 6:00 PM',
  notesDate: '12 Jun 6:00 PM',
  quizDate: '12 Jun 6:00 PM',
  liveUrl: hasSchedule ? 'https://example.com/j/1234567890?pwd=abcd123...' : '-',
  scheduleDate: hasSchedule ? 'Mon 13 Jun 2024' : '-',
})

export const classTopics = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((id) => topicRow(id, id !== 3 && id !== 4))

// ---- Students performance --------------------------------------------------

const studentNames = [
  'Alex Morgan', 'Jamie Carter', 'Taylor Reed', 'Jordan Blake', 'Casey Lin',
  'Riley Quinn', 'Morgan Hale', 'Avery Stone', 'Sam Rivera', 'Drew Parker',
]

export const studentPerformance = studentNames.map((name, index) => ({
  id: index + 1,
  name: `${name} Long Long Name Name Long Long Na...`,
  quizScore: '78%',
  attendance: '100%',
  replayViews: '100%',
  remarks: 'Needs practice',
}))

export const studentDetail = {
  name: 'Alex Morgan Long Long Name Long',
  form: 2,
  group: 'Group A',
}

const topicName = 'Topic Name Here Long Long Topic Name Name Quiz Topic Name Here Long Long N...'
const session = (attended = true) => ({
  quiz: attended ? '89%' : '-',
  attendance: attended ? 'Attend' : 'Absent',
  replay: '100%',
  remarks: '-',
})

// A topic can hold several sessions (shown as stacked rows).
export const studentScores = [
  { id: 1, topic: topicName, sessions: [session(), session()] },
  { id: 2, topic: topicName, sessions: [session()] },
  { id: 3, topic: topicName, sessions: [session(false)] },
  { id: 4, topic: topicName, sessions: [session()] },
  { id: 5, topic: topicName, sessions: [session()] },
  { id: 6, topic: topicName, sessions: [session()] },
]

export const studentOverview = [
  { label: 'Quiz Scores', icon: '/assets/icons/quiz.svg', iconClass: 'w-15', value: '89%' },
  { label: 'Attendance', icon: '/assets/icons/student.svg', iconClass: 'w-10', value: '100%' },
  { label: 'Replay Views', icon: '/assets/icons/playback.svg', iconClass: 'w-10', value: '100%' },
]

// ---- Students subscription -------------------------------------------------

const subscriptionStatuses = ['Active', 'Expired Soon', 'Expired', 'Active', 'Active', 'Active', 'Active', 'Active', 'Active', 'Active']
export const subscriptionStatusClass = {
  Active: 'text-green-100',
  'Expired Soon': 'text-[#FDBA10]',
  Expired: 'text-red-100',
}

export const studentSubscriptions = studentNames.map((name, index) => ({
  id: index + 1,
  name: `${name} Long Long Name Name Long Long Na...`,
  plan: '3 Month',
  startDate: '1 Jan 2025',
  endDate: '1 Mar 2025',
  status: subscriptionStatuses[index],
}))

export const subscriptionHistory = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  plan: '3 Month',
  startDate: '1 Jan 2025',
  endDate: '1 Dec 2025',
  payment: 'FPX',
}))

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
  topic: '',
  form: '2',
  group: 'Group A',
  date: '',
  time: '',
  zoomUrl: 'https://example.com/j/1234567890?pwd=abcd1234efgh5678',
}

export const emptyMaterial = { topic: '', form: '', group: '' }
export const filledMaterial = { topic: topicOptions[0], form: '2', group: 'Group A' }

export const emptyReplay = { form: '', group: '', topic: '', startDate: '' }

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
  topic: topicOptions[0],
  form: '2',
  group: 'Group A',
  startDate: '2025-06-29',
  endDate: '2025-06-30',
  estimatedTime: '15 minutes',
  attempts: '5',
  maxScore: '10',
  totalQuestions: '5',
  autoMark: 'Yes',
}

export const sampleQuestionImage = '/assets/images/sample/sample-question.svg'
