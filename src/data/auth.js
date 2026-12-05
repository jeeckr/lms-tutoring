export const landingNavLinks = [
  { label: 'Home', to: '/home' },
  { label: 'Timetable', to: '#' },
  { label: 'Classes', to: '#' },
  { label: 'Register', to: '/create-account' },
  { label: 'Login', to: '/login' },
]

export const helpNavLinks = [{ label: 'Help', to: '#' }]

export const footerLinks = ['Home', 'Timetable', 'Classes', 'Inbox', 'FAQ', 'Support']

export const classPreviews = Array.from({ length: 6 }, (_, i) => ({
  id: `class-${i + 1}`,
  subject: 'Add Math',
  title: 'Probability Distributions',
}))

export const quickStudy = Array.from({ length: 6 }, (_, i) => ({
  id: `quick-${i + 1}`,
  subject: 'Add Math',
  title: 'Probability Distributions',
}))

export const newsItems = Array.from({ length: 6 }, (_, i) => ({
  id: `news-${i + 1}`,
  alt: `News update ${i + 1}`,
}))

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
