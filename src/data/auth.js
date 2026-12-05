export const landingNavLinks = [
  { label: 'Home', to: '/home' },
  { label: 'Timetable', to: '#' },
  { label: 'Classes', to: '#' },
  { label: 'Register', to: '/create-account' },
  { label: 'Login', to: '/login' },
]

export const helpNavLinks = [{ label: 'Help', to: '#' }]

export const footerLinks = ['Home', 'Timetable', 'Classes', 'Inbox', 'FAQ', 'Support']

const fmtDate = (offsetDays) => {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

const tutorImage = (n) => `/assets/images/people/tutor-${n}.svg`

export const classPreviews = [
  { id: 'class-1', subject: 'Add Math', title: 'Probability Distributions', image: tutorImage(1), tutor: 'Mr. Farid Hakim' },
  { id: 'class-2', subject: 'Physics', title: 'Projectile Motion', image: tutorImage(2), tutor: 'Ms. Liyana Roslan' },
  { id: 'class-3', subject: 'Chemistry', title: 'Organic Reactions', image: tutorImage(3), tutor: 'Dr. Kavitha Nair' },
  { id: 'class-4', subject: 'Biology', title: 'Cell Division', image: tutorImage(4), tutor: 'Mr. Daniel Tan' },
  { id: 'class-5', subject: 'English', title: 'Essay Structure', image: tutorImage(5), tutor: 'Ms. Sofia Marzuki' },
  { id: 'class-6', subject: 'History', title: 'Road to Merdeka', image: tutorImage(6), tutor: 'Mr. Hazim Zulkifli' },
]

export const quickStudy = [
  { id: 'quick-1', subject: 'Maths', title: 'Quadratic Functions', image: tutorImage(3), tutor: 'Dr. Kavitha Nair' },
  { id: 'quick-2', subject: 'Science', title: 'Forces & Motion', image: tutorImage(5), tutor: 'Ms. Sofia Marzuki' },
  { id: 'quick-3', subject: 'Bahasa Melayu', title: 'Karangan Naratif', image: tutorImage(1), tutor: 'Mr. Farid Hakim' },
  { id: 'quick-4', subject: 'Geography', title: 'River Systems', image: tutorImage(6), tutor: 'Mr. Hazim Zulkifli' },
  { id: 'quick-5', subject: 'Accounts', title: 'Trial Balance', image: tutorImage(2), tutor: 'Ms. Liyana Roslan' },
  { id: 'quick-6', subject: 'ICT', title: 'Intro to Algorithms', image: tutorImage(4), tutor: 'Mr. Daniel Tan' },
]

// News cards; dates are relative to today so the page never looks stale.
export const newsItems = [
  { id: 'news-1', title: 'Study Sprint 2026 opens', date: fmtDate(-2), text: 'Six weeks of free revision workshops for every level.', hue: 0 },
  { id: 'news-2', title: 'New Physics lab sessions', date: fmtDate(-6), text: 'Live demo experiments join the Form 4 timetable.', hue: 150 },
  { id: 'news-3', title: 'Mock exam week', date: fmtDate(4), text: 'Practice papers with tutor feedback within 48 hours.', hue: 40 },
  { id: 'news-4', title: 'Parent report upgrade', date: fmtDate(-12), text: 'Monthly attendance and progress now sent by WhatsApp.', hue: 290 },
  { id: 'news-5', title: 'Meet our new tutors', date: fmtDate(-18), text: 'Three subject specialists join the English and Science team.', hue: 200 },
  { id: 'news-6', title: 'Holiday revision camp', date: fmtDate(21), text: 'A three-day intensive camp before the year-end break.', hue: 90 },
]

export const accountTypes = [
  { key: 'parent', label: 'Parent', description: 'Manage your child’s account and oversee their progress.', to: '/create-parent-account' },
  { key: 'tutor', label: 'Tutor', description: 'Manage assigned classes and support student progress.', to: '/create-tutor-account' },
  { key: 'student', label: 'Student', description: 'Join live class and access your learning materials.', to: '/create-student-account' },
  { key: 'admin', label: 'Admin', description: 'Oversee the entire system and manage all users.', to: '/login' },
]

export const parentWelcomeFeatures = [
  { icon: 'chart', text: 'Keep track of your children’s progress and performance.' },
  { icon: 'iconoir:calendar', text: 'View live class schedules and their attendances.' },
  { icon: 'iconoir:chat-bubble', text: 'Communicate directly with teachers when necessary' },
]

export const tutorWelcomeFeatures = [
  { icon: 'chart', text: 'Keep track of your students’ progress and performance.' },
  { icon: 'iconoir:calendar', text: 'Schedule live classes and record attendances.' },
  { icon: 'iconoir:chat-bubble', text: 'Communicate directly with parents when necessary' },
]

// Dummy values shown on the success screens (no backend).
export const demoStudent = { name: 'Aisyah Rahman', grade: 'Form 5 (2025)' }

// Seconds before the verification code can be re-sent.
export const RESEND_SECONDS = 30
export const OTP_LENGTH = 6

// Demo accounts shown on the login form. Clicking one fills the form; submitting it opens that role's dashboard.
export const demoAccounts = [
  { role: 'Student', email: 'student@example.com', password: 'demo1234', to: '/student/dashboard', icon: 'solar:square-academic-cap-bold' },
  { role: 'Tutor', email: 'tutor@example.com', password: 'demo1234', to: '/tutor/dashboard', icon: 'solar:presentation-graph-bold' },
  { role: 'Parent', email: 'parent@example.com', password: 'demo1234', to: '/parent/home', icon: 'solar:users-group-rounded-bold' },
  { role: 'Admin', email: 'admin@example.com', password: 'demo1234', to: '/admin/dashboard', icon: 'solar:shield-user-bold' },
]
