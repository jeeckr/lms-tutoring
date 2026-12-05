// Fictional dummy data for the admin panel (no real people, e-mails or URLs).

export const findById = (list, id) => list.find((item) => String(item.id) === String(id)) ?? list[0]

const LONG_NAME = 'Daniel Faris Ahmad Bin Long Name Example Surname Long...'
const LONG_EMAIL = 'daniel.faris.long.address@example.com'
const TUTOR_NAME = 'Sir Name Long Long Name...'

/* ------------------------------ Dashboard ------------------------------ */

export const dashboardStats = {
  students: '1,234',
  parents: '1,234',
  tutors: '1,234',
  activeSubscriptions: '1,234',
}

export const upcomingClassesToday = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  group: 'Group A',
  form: 2,
  tutor: TUTOR_NAME,
  subject: 'Add Math Long Long Name...',
  time: '5:00PM',
  students: 40,
  liveUrl: 'https://meet.example.com/j/123478...',
}))

export const studentPerformanceOverview = {
  avgQuizScore: 78,
  subjectsUnder60: 2,
  lowAttendanceBySubject: [
    { name: 'Add Math', count: 5, width: 72, barClass: 'bg-gradient-to-r from-rose-400 to-amber-200' },
    { name: 'Science', count: 4, width: 58, barClass: 'bg-sky-500' },
  ],
}

/* -------------------------------- Classes ------------------------------- */

export const classes = [
  { id: 1, subject: 'Add Math', tutor: LONG_NAME, totalClasses: 4, status: 'Active' },
  { id: 2, subject: 'Math', tutor: LONG_NAME, totalClasses: 4, status: 'Active' },
  { id: 3, subject: 'Bahasa Malaysia', tutor: LONG_NAME, totalClasses: 4, status: 'Active' },
  { id: 4, subject: 'English', tutor: LONG_NAME, totalClasses: 4, status: 'Active' },
  { id: 5, subject: 'Physics', tutor: LONG_NAME, totalClasses: 4, status: 'Active' },
]

export const classDetail = {
  tutor: 'Daniel Faris Ahmad Bin Long Name Example Surname',
  status: 'Active',
  subscriptionInfo: [
    ['Plan Subscription', '3 Month'],
    ['Start Date', '1 Jan 2025'],
    ['End Date', '1 Mar 2025'],
    ['Amount Paid', 'RM1,234.56'],
    ['Billing Cycle', '3 Month'],
    ['Pro-rated Adjustment', 'No'],
    ['Last Renewal Date', '1 Apr 2025'],
  ],
  subjectsCovered: ['Add Math', 'Biology', 'Bahasa Malaysia'],
  sessions: ['A', 'B', 'C', 'D', 'E'].map((letter, i) => ({
    id: i + 1,
    group: `Group ${letter}`,
    form: 2,
    topic: 'Topic Name Long Long N...',
    date: '12 Jan 2025',
    time: '5:00PM',
    status: 'Scheduled',
  })),
}

export const classFormOptions = {
  subjects: ['Add Math', 'Math'],
  tutors: ['Sir Fathi', 'Sir Amir', 'Madam Aisyah'],
  statuses: ['Scheduled', 'Ongoing', 'Completed', 'Cancelled'],
}

export const classFormDefaults = {
  subject: 'Add Math',
  groupName: 'Group A - Form 4',
  tutor: 'Sir Fathi',
  date: '2025-01-12',
  period: 'PM',
  time: '20:00',
  status: 'Scheduled',
}

/* -------------------------------- Students ------------------------------ */

export const students = [
  {
    id: 1,
    name: LONG_NAME,
    subjectsEnrolled: 4,
    email: LONG_EMAIL,
    password: '********',
    parent: { id: 1, name: 'Ahmad Rahman Bin Am...', email: 'ahmad.rahman@exam...' },
    status: 'Active',
  },
  {
    id: 2,
    name: LONG_NAME,
    subjectsEnrolled: 4,
    email: LONG_EMAIL,
    password: '********',
    parent: null,
    parentEmail: 'ahmad.rahman@exam...',
    status: 'Suspend',
  },
  {
    id: 3,
    name: LONG_NAME,
    subjectsEnrolled: 4,
    email: LONG_EMAIL,
    password: '********',
    parent: { id: 1, name: 'Ahmad Rahman Bin Am...', email: 'ahmad.rahman@exam...' },
    status: 'Active',
  },
]

export const studentDetail = {
  name: 'Daniel Faris Ahmad Bin Long Name Example Surname',
  email: 'daniel.faris@example.com',
  password: '********',
  revealedPassword: 'demo-pass-123',
  status: 'Active',
  parent: {
    id: 1,
    name: 'Ahmad Rahman Bin Long Name Example Surname',
    email: 'ahmad.rahman.long.address@example.com',
  },
  subjects: [
    { id: 1, subject: 'Add Math', group: 'Group A', form: 'Form 4', tutor: 'Sir Long Long Name Long..', plan: '9 Month', period: '1 Jan 2025 - 1 Sep 2025', payment: 'Paid', method: 'FPX', attendance: '93%', replay: '93%', quizzes: '93%', status: 'Active' },
    { id: 2, subject: 'Add Math', group: 'Group A', form: 'Form 4', tutor: 'Sir Long Long Name Long..', plan: '9 Month', period: '1 Jan 2025 - 1 Sep 2025', payment: 'Overdue', method: 'FPX', attendance: '93%', replay: '93%', quizzes: '93%', status: '-' },
    { id: 3, subject: 'Bahasa Malaysia', group: 'Group B', form: 'Form 4', tutor: 'Sir Long Long Name Long..', plan: '9 Month', period: '1 Jan 2025 - 1 Sep 2025', payment: 'Paid', method: 'FPX', attendance: '93%', replay: '93%', quizzes: '93%', status: 'Active' },
    { id: 4, subject: 'English', group: 'Group C', form: 'Form 4', tutor: 'Sir Long Long Name Long..', plan: '9 Month', period: '1 Jan 2025 - 1 Sep 2025', payment: 'Paid', method: 'FPX', attendance: '93%', replay: '93%', quizzes: '93%', status: 'Active' },
  ],
}

export const studentSubjectLogs = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  date: '1 Jan 2025',
  topic: 'Topic Name Long Long Topic Name',
  attendance: i === 3 ? 'Absent' : 'Attend',
  quiz: '89%',
  replay: '89%',
}))

/* --------------------------------- Parents ------------------------------ */

export const parents = [
  { id: 1, name: LONG_NAME, email: LONG_EMAIL, children: 2, subjects: 5, status: 'Active' },
  { id: 2, name: LONG_NAME, email: LONG_EMAIL, children: 2, subjects: 5, status: 'Suspend' },
  { id: 3, name: LONG_NAME, email: LONG_EMAIL, children: 1, subjects: 3, status: 'Active' },
]

export const parentDetail = {
  name: 'Ahmad Rahman Bin Long Name Example Surname',
  email: 'ahmad.rahman@example.com',
  status: 'Active',
  children: [
    {
      id: 1,
      name: 'Nur Aliyah Long Long Name Long Name Long Binti Rahman',
      dashboardAccess: 'Enable',
      subjects: [
        { subject: 'Math', status: 'Active', plan: '3 Month' },
        { subject: 'Bahasa Malaysia', status: 'Active', plan: '3 Month' },
        { subject: 'Science', status: 'Active', plan: '3 Month' },
      ],
    },
    {
      id: 2,
      name: 'Hakim Rahman Long Name Example',
      dashboardAccess: 'Disable',
      subjects: [{ subject: 'English', status: 'Active', plan: '6 Month' }],
    },
  ],
}

export const childDetail = {
  name: 'Nur Aliyah Long Long Name Long Name Long',
  email: 'nur.aliyah@example.com',
  status: 'Active',
  subject: 'Math',
  payments: [
    { id: 1, group: 'Group A', form: 'Form 4', tutor: 'Sir Long Long  NName Long..', start: '1 Jan 2025', end: '1 Mar 2025', amount: 'RM123.45', paidOn: '1 Jan 2025', status: 'Active', method: 'FPX' },
    { id: 2, group: 'Group A', form: 'Form 4', tutor: 'Sir Long Long  NName Long..', start: '1 Jan 2025', end: '1 Mar 2025', amount: 'RM123.45', paidOn: '1 Jan 2025', status: 'Overdue', method: 'FPX' },
    { id: 3, group: 'Group A', form: 'Form 4', tutor: 'Sir Long Long  NName Long..', start: '1 Jan 2025', end: '1 Mar 2025', amount: 'RM123.45', paidOn: '1 Jan 2025', status: 'Active', method: 'FPX' },
  ],
}

/* --------------------------------- Tutors ------------------------------- */

export const tutors = [
  { id: 1, name: LONG_NAME, email: LONG_EMAIL, totalSubjects: 2, replayCompliance: '87%', avgAttendance: '87%', status: 'Active' },
  { id: 2, name: LONG_NAME, email: LONG_EMAIL, totalSubjects: 2, replayCompliance: '-', avgAttendance: '-', status: 'Suspend' },
  { id: 3, name: LONG_NAME, email: LONG_EMAIL, totalSubjects: 1, replayCompliance: '92%', avgAttendance: '90%', status: 'Active' },
]

export const tutorDetail = {
  name: 'Daniel Faris Ahmad Bin Long Name Example Surname',
  email: 'daniel.faris@example.com',
  status: 'Active',
  subjects: [
    {
      subject: 'Add Math',
      groups: [
        { id: 1, group: 'Group A', form: 'Form 4', status: 'Scheduled', pendingReplay: 2, students: 80 },
        { id: 2, group: 'Group A', form: 'Form 4', status: 'Complete', pendingReplay: 0, students: 80 },
      ],
    },
    {
      subject: 'Math',
      groups: [
        { id: 3, group: 'Group B', form: 'Form 4', status: 'Scheduled', pendingReplay: 1, students: 64 },
        { id: 4, group: 'Group B', form: 'Form 4', status: 'Complete', pendingReplay: 0, students: 64 },
      ],
    },
  ],
}

export const tutorReplayDetail = {
  tutor: 'Nur Aliyah Long Long Name Long Name Long Name Long',
  email: 'nur.aliyah@example.com',
  status: 'Active',
  subject: 'Add Math',
  group: 'Group A',
  form: 'Form 4',
  classStatus: 'Scheduled',
  topics: [
    { id: 1, topic: 'Topic Name Long Long Topic Name', date: '22 Jan 2025', status: 'Uploaded', pendingDays: '-', absent: 2 },
    { id: 2, topic: 'Topic Name Long Long Topic Name', date: '22 Jan 2025', status: 'Pending', pendingDays: '2 Day', absent: 2 },
    { id: 3, topic: 'Topic Name Long Long Topic Name', date: '22 Jan 2025', status: 'Uploaded', pendingDays: '-', absent: 1 },
    { id: 4, topic: 'Topic Name Long Long Topic Name', date: '22 Jan 2025', status: 'Uploaded', pendingDays: '-', absent: 0 },
  ],
}

/* ------------------------------ Subscriptions --------------------------- */

export const subscriptions = [
  { id: 1, student: LONG_NAME, parent: LONG_NAME, plan: '3 Month', period: '1 Jan 2025 - 1 Mar 2025', status: 'Active', amount: 'RM1,234.56' },
  { id: 2, student: LONG_NAME, parent: LONG_NAME, plan: '3 Month', period: '1 Jan 2025 - 1 Mar 2025', status: 'Active', amount: 'RM1,234.56' },
  { id: 3, student: LONG_NAME, parent: LONG_NAME, plan: '6 Month', period: '1 Feb 2025 - 1 Aug 2025', status: 'Active', amount: 'RM2,100.00' },
  { id: 4, student: LONG_NAME, parent: LONG_NAME, plan: '9 Month', period: '1 Jan 2025 - 1 Sep 2025', status: 'Cancelled', amount: 'RM3,000.00' },
  { id: 5, student: LONG_NAME, parent: LONG_NAME, plan: '3 Month', period: '1 Mar 2025 - 1 Jun 2025', status: 'Active', amount: 'RM1,234.56' },
]

export const subscriptionDetail = {
  student: 'Daniel Faris Ahmad Bin Long Name Example Surname',
  parent: 'Ahmad Rahman Bin Long Name Example Surname',
  status: 'Active',
  info: classDetail.subscriptionInfo,
  subjectsCovered: classDetail.subjectsCovered,
  payments: Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    date: '1 Jan 2025',
    amount: 'RM1,234.56',
    method: 'FPX',
    status: 'Paid',
  })),
}

/* ---------------------------- Study materials --------------------------- */

// One entry per tutor/subject; `groups` are the class groups with upload counts.
export const materialTutors = [
  {
    id: 1,
    tutor: 'Daniel Faris Bin Ahmad Example',
    subject: 'Add Math',
    groups: [
      { id: 1, group: 'Group A', form: 'Form 4', replayCount: 9, notesCount: 9 },
      { id: 2, group: 'Group B', form: 'Form 4', replayCount: 9, notesCount: 9 },
      { id: 3, group: 'Group C', form: 'Form 5', replayCount: 7, notesCount: 5 },
    ],
  },
  {
    id: 2,
    tutor: 'Aisyah Binti Omar Example',
    subject: 'Math',
    groups: [{ id: 4, group: 'Group A', form: 'Form 3', replayCount: 6, notesCount: 8 }],
  },
]

export const materialGroupDetail = {
  tutor: 'Daniel Faris Ahmad Bin Long Name Example Surname',
  subject: 'Add Math',
  groupLabel: 'Group A - Form 4',
  items: [
    { id: 1, topic: 'Topic Name Long Long Name Topic', assignDate: '12 Jan 2025', status: 'Uploaded', uploadedOn: '12 Jan 2025' },
    { id: 2, topic: 'Topic Name Long Long Name Topic', assignDate: '12 Jan 2025', status: 'Pending', uploadedOn: '-' },
    { id: 3, topic: 'Topic Name Long Long Name Topic', assignDate: '19 Jan 2025', status: 'Uploaded', uploadedOn: '19 Jan 2025' },
  ],
}

/* -------------------------------- Reports ------------------------------- */

export const reportOverview = {
  revenue: { date: '12 Jun 2025', amount: 'RM1,234.56' },
  quizScore: '89%',
  subjectProgress: '87%',
  replaysWatched: '87%',
  topAttendance: 'Group A - Form 2',
  lowAttendance: 'Group A - Form 3',
}

export const revenueRows = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  student: LONG_NAME,
  start: '1 Jan 2025',
  end: '1 Mar 2025',
  plan: '3 Month',
  amount: 'RM123.45',
  method: 'FPX',
  status: i % 2 === 0 ? 'Paid' : 'Unpaid',
}))

export const studentPerformanceRows = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  student: LONG_NAME,
  subject: 'Add Math',
  quiz: '89%',
  attendance: '89%',
  progress: '89%',
  replays: 5,
  alert: i % 2 === 0 ? '-' : 'Low Attendance',
}))

export const replayUsageRows = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  tutor: LONG_NAME,
  subject: 'Add Math',
  group: 'Group A',
  form: 'Form 4',
  uploadStatus: i % 2 === 0 ? 'Uploaded' : 'Pending',
  expiry: '15 Jan 2025',
  views: 80,
  access: i % 2 === 0 ? 'Active' : 'Expired',
}))

export const classAttendanceRows = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  tutor: LONG_NAME,
  subject: 'Add Math',
  group: 'Group A',
  form: 'Form 4',
  date: '1 Jan 2025',
  time: '5:00 PM - 7:00 PM',
  totalStudents: 80,
  attend: 78,
  absent: 2,
  status: i % 2 === 0 ? 'Completed' : 'Ongoing',
}))

export const studentsPerformance = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  student: 'Daniel Faris Ahmad Bin Example',
  parentName: 'Ahmad Rahman Bin Am...',
  parentEmail: 'ahmad.rahman@example.com',
  subject: 'Add Math',
  group: 'Group A',
  form: 'Form 4',
  quiz: '100%',
  attendance: '100%',
  lastActive: '22 Jan',
}))

/* ---------------------------- Customer support -------------------------- */

export const tickets = [
  { id: 1, code: 'TCK-001', user: LONG_NAME, userType: 'Student', category: 'Payment', priority: 'High', status: 'Pending', createdOn: '1 Jan 2025' },
  { id: 2, code: 'TCK-002', user: LONG_NAME, userType: 'Parent', category: 'Children', priority: 'Low', status: 'In Progress', createdOn: '1 Jan 2025' },
  { id: 3, code: 'TCK-003', user: LONG_NAME, userType: 'Tutor', category: 'Replay Upload', priority: 'Medium', status: 'Resolved', createdOn: '2 Jan 2025' },
  { id: 4, code: 'TCK-004', user: LONG_NAME, userType: 'Student', category: 'Class Access', priority: 'High', status: 'Pending', createdOn: '3 Jan 2025' },
  { id: 5, code: 'TCK-005', user: LONG_NAME, userType: 'Parent', category: 'Payment', priority: 'Low', status: 'In Progress', createdOn: '4 Jan 2025' },
  { id: 6, code: 'TCK-006', user: LONG_NAME, userType: 'Student', category: 'Account', priority: 'Medium', status: 'Resolved', createdOn: '5 Jan 2025' },
]

/* ---------------------------- Generic form options ---------------------- */

export const accountStatusOptions = ['Active', 'Suspend']
export const subscriptionPlanOptions = ['3 Month', '6 Month', '9 Month']
