// Fictional dummy data for the admin panel (no real people, e-mails or URLs).
// Everything is built from a few base tables (tutors, students, parents, classes, groups, enrollments,
// subscriptions) so the detail pages, lists and reports stay consistent. Dates are relative to today.

/* --------------------------------- Helpers ------------------------------ */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const addDays = (n) => {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + n)
  return d
}
const addMonths = (date, n) => {
  const d = new Date(date)
  d.setMonth(d.getMonth() + n)
  return d
}
const fmt = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
const fmtShort = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]}`
const toIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const rm = (n) => `RM${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const pct = (n) => `${n}%`
const avg = (list) => Math.round(list.reduce((sum, n) => sum + n, 0) / list.length)

const to12 = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')}${h >= 12 ? 'PM' : 'AM'}`
}
const timeRange = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  const end = `${String((h + 2) % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}`
  return `${to12(hhmm).replace(/(AM|PM)/, ' $1')} - ${to12(end).replace(/(AM|PM)/, ' $1')}`
}

export const findById = (list, id) => list.find((item) => String(item.id) === String(id)) ?? list[0]

const photo = (id) => `/assets/images/people/tutor-${((id - 1) % 6) + 1}.svg`

/* --------------------------------- Tutors ------------------------------- */

// [id, name, email, status, replay compliance %, avg attendance %]
const TUTOR_ROWS = [
  [1, 'Muhammad Daniel Faris Bin Ahmad Zulkifli Long Name Example', 'daniel.faris.long.address@example.com', 'Active', 91, 88],
  [2, 'Aisyah Binti Omar', 'aisyah.omar@example.com', 'Active', 96, 93],
  [3, 'Rajesh Kumar Nair', 'rajesh.nair@example.com', 'Active', 84, 90],
  [4, 'Tan Mei Ling', 'meiling.tan@example.com', 'Active', 89, 87],
  [5, 'Sofia Hernandez', 'sofia.hernandez@example.com', 'Suspend', null, null],
  [6, 'Kwame Mensah', 'kwame.mensah@example.com', 'Active', 78, 82],
]

const tutorBase = TUTOR_ROWS.map(([id, name, email, status, compliance, attendance]) => ({
  id,
  name,
  email,
  status,
  photo: photo(id),
  replayCompliance: compliance === null ? '-' : pct(compliance),
  avgAttendance: attendance === null ? '-' : pct(attendance),
}))

/* ------------------------------ Classes (subjects) ---------------------- */

// [id, subject, tutorId, status]
const CLASS_ROWS = [
  [1, 'Add Math', 1, 'Active'],
  [2, 'Math', 2, 'Active'],
  [3, 'Science', 2, 'Active'],
  [4, 'Physics', 3, 'Active'],
  [5, 'English', 4, 'Active'],
  [6, 'Bahasa Malaysia', 5, 'Completed'],
  [7, 'Biology', 6, 'Active'],
  [8, 'Chemistry (Extended Revision Programme for SPM Candidates)', 6, 'Scheduled'],
]

const TOPICS = {
  'Add Math': ['Quadratic Functions', 'Simultaneous Equations', 'Differentiation: Rates of Change and Optimisation Problems', 'Circular Measure', 'Progressions'],
  Math: ['Algebraic Expressions', 'Linear Equations', 'Statistics and Probability', 'Ratios and Rates', 'Polygons'],
  Science: ['Cell Structure', 'Photosynthesis', 'States of Matter', 'Force and Motion', 'Acids and Bases'],
  Physics: ['Newton Laws of Motion', 'Forces and Pressure', 'Heat Transfer', 'Waves and Light', 'Electricity'],
  English: ['Reading Comprehension', 'Essay Writing', 'Grammar in Context', 'Summary Writing', 'Literature: Short Stories'],
  'Bahasa Malaysia': ['Karangan Naratif', 'Tatabahasa', 'Rumusan', 'Peribahasa', 'Novel'],
  Biology: ['Cell Division', 'Nutrition', 'Respiration', 'Transport in Humans', 'Ecosystems'],
  Chemistry: ['Atomic Structure', 'Chemical Bonds', 'Acids Bases and Salts', 'Rate of Reaction', 'Redox'],
}
const topicsOf = (subject) => TOPICS[subject] ?? TOPICS[subject.split(' ')[0]] ?? TOPICS.Math

// [id, classId, group, form, start time, students, days until next class (negative = last class),
//  pending replays, meeting code]
const GROUP_ROWS = [
  [1, 1, 'Group A', 4, '17:00', 38, 0, 2, 'adm-fa4-7q2'],
  [2, 1, 'Group B', 4, '20:30', 32, 1, 0, 'adm-fb4-k81'],
  [3, 1, 'Group C', 5, '19:00', 27, -2, 1, 'adm-fc5-x93'],
  [4, 2, 'Group A', 3, '16:00', 45, 0, 0, 'mth-fa3-p40'],
  [5, 2, 'Group B', 2, '18:15', 41, 2, 3, 'mth-fb2-d56'],
  [6, 3, 'Group A', 2, '17:30', 52, 0, 0, 'sci-fa2-m17'],
  [7, 4, 'Group A', 4, '20:00', 29, 3, 1, 'phy-fa4-c62'],
  [8, 5, 'Group A', 1, '15:30', 56, 0, 0, 'eng-fa1-w05'],
  [9, 5, 'Group B', 4, '19:30', 34, -1, 2, 'eng-fb4-r38'],
  [10, 6, 'Group A', 3, '16:30', 48, 1, 0, 'bm-fa3-t74'],
  [11, 7, 'Group A', 4, '18:00', 25, 0, 4, 'bio-fa4-h29'],
  [12, 8, 'Group A', 4, '21:00', 31, 4, 0, 'chm-fa4-z88'],
]

const classBase = CLASS_ROWS.map(([id, subject, tutorId, status]) => ({ id, subject, tutorId, status }))

const groupBase = GROUP_ROWS.map(([id, classId, group, form, time, students, days, pending, code]) => {
  const klass = classBase.find((c) => c.id === classId)
  const tutor = tutorBase.find((t) => t.id === klass.tutorId)
  const nextDate = addDays(days)
  return {
    id,
    classId,
    group,
    form,
    time,
    students,
    days,
    pending,
    subject: klass.subject,
    tutorId: tutor.id,
    tutor: tutor.name,
    liveUrl: `https://meet.example.com/${code}`,
    date: nextDate,
    status: days < 0 ? 'Completed' : days === 0 ? 'Ongoing' : 'Scheduled',
    topic: topicsOf(klass.subject)[id % 5],
  }
})

// Replay / notes items of one group (older ones uploaded, the latest `pending` ones are not).
const groupItems = (group) => {
  const topics = topicsOf(group.subject)
  const count = 4 + (group.id % 3)
  const uploadedCount = Math.max(count - group.pending, 1)
  return Array.from({ length: count }, (_, i) => {
    const pending = i >= uploadedCount
    const pendingDays = pending ? count - i : 0
    const assigned = addDays(pending ? -pendingDays : -(10 + 7 * (uploadedCount - 1 - i)))
    return {
      id: i + 1,
      topic: topics[(i + group.id) % topics.length],
      assignDate: fmt(assigned),
      date: fmt(assigned),
      status: pending ? 'Pending' : 'Uploaded',
      uploadedOn: pending ? '-' : fmt(addDays(-(8 + 7 * (uploadedCount - 1 - i)))),
      pendingDays: pending ? `${pendingDays} Day${pendingDays > 1 ? 's' : ''}` : '-',
      absent: (group.id * 3 + i * 2) % 6,
    }
  })
}

/* -------------------------------- Students ------------------------------ */

// [id, name, email, parentId, status]
const STUDENT_ROWS = [
  [1, 'Nur Aliyah Binti Rahman', 'aliyah.rahman@example.com', 1, 'Active'],
  [2, 'Hakim Rahman', 'hakim.rahman@example.com', 1, 'Active'],
  [3, 'Priya Devi Subramaniam', 'priya.subramaniam@example.com', 2, 'Active'],
  [4, 'Arjun Subramaniam', 'arjun.subramaniam@example.com', 2, 'Active'],
  [5, 'Chloe Wong Xin Yi', 'chloe.wong@example.com', 3, 'Active'],
  [6, 'Ethan Lim Jun Hao', 'ethan.lim@example.com', 4, 'Active'],
  [7, 'Zara Khalid', 'zara.khalid@example.com', 5, 'Active'],
  [8, 'Lucas Tan Wei Jie', 'lucas.tan@example.com', 6, 'Active'],
  [9, 'Amir Hamzah Bin Yusof', 'amir.hamzah@example.com', null, 'Suspend'],
]

// [id, parentName, email, status]
const PARENT_ROWS = [
  [1, 'Ahmad Rahman Bin Abdullah Long Name Example Surname', 'ahmad.rahman.long.address@example.com', 'Active'],
  [2, 'Subramaniam Ramasamy', 'subra.ramasamy@example.com', 'Active'],
  [3, 'Wong Mei Fong', 'meifong.wong@example.com', 'Active'],
  [4, 'Lim Kok Wei', 'kokwei.lim@example.com', 'Suspend'],
  [5, 'Farah Khalid', 'farah.khalid@example.com', 'Active'],
  [6, 'Tan Siew Lan', 'siewlan.tan@example.com', 'Active'],
]

const parentBase = PARENT_ROWS.map(([id, name, email, status]) => ({ id, name, email, status }))

// Subject enrollments of the students.
// [id, studentId, groupId, plan months, start (days from today), payment, method, attendance, replay, quiz, status]
const ENROLLMENT_ROWS = [
  [1, 1, 5, 6, -40, 'Paid', 'FPX', 94, 81, 88, 'Active'],
  [2, 1, 6, 6, -40, 'Paid', 'FPX', 91, 76, 79, 'Active'],
  [3, 2, 4, 3, -70, 'Paid', 'Credit Card', 86, 70, 72, 'Active'],
  [4, 2, 10, 3, -70, 'Overdue', 'Credit Card', 72, 58, 66, 'Suspend'],
  [5, 3, 1, 9, -60, 'Paid', 'e-Wallet', 96, 92, 91, 'Active'],
  [6, 3, 7, 9, -60, 'Paid', 'e-Wallet', 89, 84, 85, 'Active'],
  [7, 3, 12, 3, -20, 'Paid', 'FPX', 92, 77, 83, 'Active'],
  [8, 3, 9, 3, -20, 'Paid', 'FPX', 95, 88, 90, 'Active'],
  [9, 4, 8, 3, -15, 'Paid', 'FPX', 81, 66, 74, 'Active'],
  [10, 5, 2, 6, -130, 'Paid', 'Online Banking', 88, 79, 81, 'Active'],
  [11, 5, 11, 6, -130, 'Paid', 'Online Banking', 76, 61, 69, 'Active'],
  [12, 5, 9, 6, -130, 'Paid', 'Online Banking', 93, 85, 87, 'Active'],
  [13, 6, 1, 9, -35, 'Paid', 'Credit Card', 84, 72, 77, 'Active'],
  [14, 6, 12, 3, -100, 'Paid', 'Credit Card', 69, 52, 54, 'Expired'],
  [15, 7, 3, 9, -200, 'Paid', 'FPX', 90, 83, 86, 'Active'],
  [16, 8, 4, 3, -10, 'Unpaid', 'Online Banking', 64, 47, 58, 'Active'],
  [17, 8, 10, 3, -10, 'Overdue', 'Online Banking', 71, 55, 62, 'Suspend'],
  [18, 9, 6, 3, -120, 'Paid', 'e-Wallet', 58, 40, 49, 'Expired'],
]

const PRICE_BY_MONTHS = { 3: 330, 6: 620, 9: 890, 12: 1150 }

const enrollments = ENROLLMENT_ROWS.map(([id, studentId, groupId, months, startOffset, payment, method, attendance, replay, quiz, status]) => {
  const group = groupBase.find((g) => g.id === groupId)
  const start = addDays(startOffset)
  const student = STUDENT_ROWS.find((s) => s[0] === studentId)
  return {
    id,
    studentId,
    student: student[1],
    groupId,
    subject: group.subject,
    group: group.group,
    form: `Form ${group.form}`,
    tutor: group.tutor,
    months,
    plan: `${months} Month`,
    startDate: start,
    endDate: addMonths(start, months),
    start: fmt(start),
    end: fmt(addMonths(start, months)),
    period: `${fmt(start)} - ${fmt(addMonths(start, months))}`,
    amountValue: PRICE_BY_MONTHS[months],
    amount: rm(PRICE_BY_MONTHS[months]),
    payment,
    method,
    attendanceValue: attendance,
    replayValue: replay,
    quizValue: quiz,
    attendance: pct(attendance),
    replay: pct(replay),
    quizzes: pct(quiz),
    status,
  }
})

const enrollmentsOf = (studentId) => enrollments.filter((e) => e.studentId === studentId)

export const students = STUDENT_ROWS.map(([id, name, email, parentId, status]) => {
  const parent = parentBase.find((p) => p.id === parentId) ?? null
  return {
    id,
    name,
    subjectsEnrolled: enrollmentsOf(id).length,
    email,
    password: '********',
    parent: parent && { id: parent.id, name: parent.name, email: parent.email },
    parentEmail: parent ? parent.email : 'hamzah.yusof.parent@example.com',
    status,
  }
})

export const getStudentDetail = (id) => {
  const student = findById(students, id)
  const subjects = enrollmentsOf(student.id)
  return {
    ...student,
    revealedPassword: `demo-pass-${1000 + student.id * 37}`,
    subjects,
  }
}

// Subject enrolled by a student (falls back to the student's first one) plus its class log.
export const getStudentSubject = (studentId, subjectId) => {
  const student = getStudentDetail(studentId)
  const subject = student.subjects.find((s) => String(s.id) === String(subjectId)) ?? student.subjects[0]
  const topics = topicsOf(subject.subject)
  const logs = Array.from({ length: 6 }, (_, i) => {
    const absent = subject.attendanceValue < 80 && i % 3 === 1
    return {
      id: i + 1,
      date: fmt(addDays(-7 * (6 - i))),
      topic: topics[(i + subject.id) % topics.length],
      attendance: absent ? 'Absent' : 'Attend',
      quiz: absent ? '-' : pct(Math.min(100, Math.max(35, subject.quizValue + ((i * 7 + subject.id * 3) % 17) - 8))),
      replay: pct(Math.min(100, Math.max(0, subject.replayValue + ((i * 5 + subject.id) % 21) - 10))),
    }
  })
  return { student, subject, logs }
}

/* --------------------------------- Parents ------------------------------ */

export const parents = parentBase.map((parent) => {
  const kids = students.filter((s) => s.parent?.id === parent.id)
  return {
    ...parent,
    children: kids.length,
    subjects: kids.reduce((sum, kid) => sum + kid.subjectsEnrolled, 0),
  }
})

export const getParentDetail = (id) => {
  const parent = findById(parents, id)
  const children = students
    .filter((s) => s.parent?.id === parent.id)
    .map((kid) => ({
      id: kid.id,
      name: kid.name,
      dashboardAccess: kid.id % 2 === 0 ? 'Disable' : 'Enable',
      subjects: enrollmentsOf(kid.id).map((e) => ({ subject: e.subject, status: e.status, plan: e.plan })),
    }))
  return { ...parent, children }
}

export const getChildDetail = (childId) => {
  const child = findById(students, childId)
  return {
    ...child,
    payments: enrollmentsOf(child.id).map((e) => ({
      id: e.id,
      subject: e.subject,
      group: e.group,
      form: e.form,
      tutor: e.tutor,
      start: e.start,
      end: e.end,
      amount: e.amount,
      paidOn: e.payment === 'Paid' ? e.start : '-',
      status: e.payment,
      method: e.method,
    })),
  }
}

/* ---------------------------------- Tutors ------------------------------ */

export const tutors = tutorBase.map((tutor) => ({
  ...tutor,
  totalSubjects: classBase.filter((c) => c.tutorId === tutor.id).length,
}))

export const getTutorDetail = (id) => {
  const tutor = findById(tutors, id)
  const subjects = classBase
    .filter((c) => c.tutorId === tutor.id)
    .map((c) => ({
      subject: c.subject,
      groups: groupBase
        .filter((g) => g.classId === c.id)
        .map((g) => ({
          id: g.id,
          group: g.group,
          form: `Form ${g.form}`,
          status: g.status === 'Completed' ? 'Complete' : g.status,
          pendingReplay: g.pending,
          students: g.students,
        })),
    }))
  return { ...tutor, subjects }
}

export const getReplayDetail = (groupId) => {
  const group = findById(groupBase, groupId)
  const tutor = tutorBase.find((t) => t.id === group.tutorId)
  return {
    tutor,
    subject: group.subject,
    group: group.group,
    form: `Form ${group.form}`,
    classStatus: group.status,
    students: group.students,
    topics: groupItems(group),
  }
}

/* --------------------------------- Dashboard ---------------------------- */

export const dashboardStats = {
  students: '1,284',
  parents: '962',
  tutors: '74',
  activeSubscriptions: '1,031',
}

export const upcomingDate = fmt(addDays(0))

export const upcomingClassesToday = groupBase
  .filter((g) => g.days === 0)
  .sort((a, b) => a.time.localeCompare(b.time))
  .map((g) => ({
    id: g.id,
    group: g.group,
    form: g.form,
    tutor: g.tutor,
    subject: g.subject,
    time: to12(g.time),
    students: g.students,
    liveUrl: g.liveUrl,
  }))

const pendingGroup = groupBase.reduce((worst, g) => (g.pending > worst.pending ? g : worst))
export const replayPending = {
  days: `${pendingGroup.pending} Days`,
  group: `${pendingGroup.group}, Form ${pendingGroup.form}`,
  subject: `${pendingGroup.subject} Subject`,
}

const BAR_CLASSES = ['bg-gradient-to-r from-rose-400 to-amber-200', 'bg-sky-500', 'bg-emerald-400']
const lowAttendanceCounts = Object.entries(
  enrollments
    .filter((e) => e.attendanceValue < 80)
    .reduce((acc, e) => ({ ...acc, [e.subject.split(' (')[0]]: (acc[e.subject.split(' (')[0]] ?? 0) + 1 }), {}),
).sort((a, b) => b[1] - a[1]).slice(0, 3)

export const studentPerformanceOverview = {
  avgQuizScore: avg(enrollments.map((e) => e.quizValue)),
  subjectsUnder60: enrollments.filter((e) => e.quizValue < 60).length,
  lowAttendanceBySubject: lowAttendanceCounts.map(([name, count], i) => ({
    name,
    count,
    width: Math.round((count / lowAttendanceCounts[0][1]) * 80),
    barClass: BAR_CLASSES[i],
  })),
}

/* -------------------------------- Classes ------------------------------- */

export const classes = classBase.map((c) => ({
  id: c.id,
  subject: c.subject,
  tutor: tutorBase.find((t) => t.id === c.tutorId).name,
  totalClasses: groupBase.filter((g) => g.classId === c.id).length * 8 + (c.id % 4),
  status: c.status,
}))

export const getClassDetail = (id) => {
  const klass = findById(classBase, id)
  const tutor = tutorBase.find((t) => t.id === klass.tutorId)
  const groups = groupBase.filter((g) => g.classId === klass.id)
  const topics = topicsOf(klass.subject)
  const months = [9, 6, 3][klass.id % 3]
  const start = addDays(-30 * klass.id - 12)
  const sessions = groups.flatMap((g) => [
    { id: g.id * 10, group: g.group, form: `Form ${g.form}`, topic: g.topic, date: fmt(g.date), time: to12(g.time), status: g.status === 'Completed' ? 'Completed' : 'Scheduled' },
    { id: g.id * 10 + 1, group: g.group, form: `Form ${g.form}`, topic: topics[(g.id + 2) % topics.length], date: fmt(addDays(g.days - 7)), time: to12(g.time), status: 'Completed' },
  ])
  const total = groups.reduce((sum, g) => sum + g.students, 0)
  return {
    id: klass.id,
    subject: klass.subject,
    tutor,
    status: klass.status,
    info: [
      ['Plan Subscription', `${months} Month`],
      ['Start Date', fmt(start)],
      ['End Date', fmt(addMonths(start, months))],
      ['Amount Paid', rm(PRICE_BY_MONTHS[months] * total)],
      ['Billing Cycle', months === 3 ? 'One-time' : 'Quarterly'],
      ['Pro-rated Adjustment', klass.id % 3 === 0 ? 'Yes' : 'No'],
      ['Last Renewal Date', fmt(addMonths(start, -months))],
    ],
    covered: topics.slice(0, 4),
    sessions,
  }
}

export const classFormOptions = {
  subjects: classBase.map((c) => c.subject),
  tutors: tutorBase.map((t) => t.name),
  statuses: ['Scheduled', 'Ongoing', 'Completed', 'Cancelled'],
}

export const classFormValues = (id) => {
  const klass = findById(classBase, id)
  const group = groupBase.find((g) => g.classId === klass.id)
  return {
    subject: klass.subject,
    groupName: `${group.group} - Form ${group.form}`,
    tutor: tutorBase.find((t) => t.id === klass.tutorId).name,
    date: toIso(group.date),
    period: Number(group.time.slice(0, 2)) >= 12 ? 'PM' : 'AM',
    time: group.time,
    status: group.status === 'Completed' ? 'Completed' : group.status === 'Ongoing' ? 'Ongoing' : 'Scheduled',
  }
}

/* ------------------------------ Subscriptions --------------------------- */

// [id, studentId, enrollment ids, status]
const SUBSCRIPTION_ROWS = [
  [1, 3, [5, 6], 'Active'],
  [2, 1, [1, 2], 'Active'],
  [3, 5, [10, 11, 12], 'Active'],
  [4, 2, [3], 'Active'],
  [5, 2, [4], 'Unpaid'],
  [6, 8, [16, 17], 'Unpaid'],
  [7, 6, [14], 'Expired'],
  [8, 7, [15], 'Active'],
  [9, 9, [18], 'Cancelled'],
  [10, 4, [9], 'Refunded'],
]

const REVENUE_STATUS = { Active: 'Paid', Expired: 'Paid', Unpaid: 'Unpaid', Refunded: 'Refunded', Cancelled: 'Cancelled' }

const subscriptionBase = SUBSCRIPTION_ROWS.map(([id, studentId, enrollIds, status]) => {
  const items = enrollIds.map((eid) => enrollments.find((e) => e.id === eid))
  const student = students.find((s) => s.id === studentId)
  const first = items[0]
  return {
    id,
    studentId,
    student: student.name,
    parent: student.parent?.name ?? '-',
    plan: first.plan,
    months: first.months,
    startDate: first.startDate,
    start: first.start,
    end: first.end,
    period: first.period,
    status,
    amountValue: items.reduce((sum, e) => sum + e.amountValue, 0),
    amount: rm(items.reduce((sum, e) => sum + e.amountValue, 0)),
    method: first.method,
    subjects: items.map((e) => e.subject),
    paymentStatus: REVENUE_STATUS[status],
  }
})

export const subscriptions = subscriptionBase.map(({ id, student, parent, plan, period, status, amount }) => ({
  id,
  student,
  parent,
  plan,
  period,
  status,
  amount,
}))

export const getSubscriptionDetail = (id) => {
  const sub = findById(subscriptionBase, id)
  const installments = Math.max(1, sub.months / 3)
  const due = Array.from({ length: installments }, (_, i) => ({ date: addMonths(sub.startDate, 3 * i), i })).filter(
    ({ date, i }) => i === 0 || date <= addDays(0),
  )
  const payments = due.map(({ date, i }) => {
    const last = i === due.length - 1
    let status = 'Paid'
    if (last && sub.status === 'Unpaid') status = 'Unpaid'
    if (last && sub.status === 'Refunded') status = 'Refunded'
    return { id: i + 1, date: fmt(date), amount: rm(Math.round((sub.amountValue / installments) * 100) / 100), method: sub.method, status }
  })
  const paid = payments.filter((p) => p.status === 'Paid').length * (sub.amountValue / installments)
  return {
    ...sub,
    info: [
      ['Plan Subscription', sub.plan],
      ['Start Date', sub.start],
      ['End Date', sub.end],
      ['Amount Paid', rm(paid)],
      ['Billing Cycle', installments === 1 ? 'One-time' : 'Quarterly'],
      ['Pro-rated Adjustment', sub.subjects.length > 2 ? 'Yes' : 'No'],
      ['Last Renewal Date', fmt(addMonths(sub.startDate, -sub.months))],
    ],
    payments,
  }
}

/* ---------------------------- Study materials --------------------------- */

// One entry per tutor/subject; `groups` are the class groups with upload counts.
export const materialTutors = classBase.map((c, index) => ({
  id: index + 1,
  tutor: tutorBase.find((t) => t.id === c.tutorId).name,
  subject: c.subject,
  groups: groupBase
    .filter((g) => g.classId === c.id)
    .map((g) => {
      const items = groupItems(g)
      return {
        id: g.id,
        group: g.group,
        form: `Form ${g.form}`,
        replayCount: items.filter((i) => i.status === 'Uploaded').length,
        notesCount: items.length + (g.id % 2),
      }
    }),
}))

export const getMaterialGroup = (groupId) => {
  const group = findById(groupBase, groupId)
  return {
    id: group.id,
    tutor: tutorBase.find((t) => t.id === group.tutorId),
    subject: group.subject,
    groupLabel: `${group.group} - Form ${group.form}`,
    items: groupItems(group),
  }
}

/* -------------------------------- Reports ------------------------------- */

const attendanceRows = groupBase.map((g, index) => {
  const absent = ((g.id * 2 + 1) % 7) + 1
  const daysAgo = g.days <= 0 ? g.days : -(g.days + index)
  return {
    id: g.id,
    tutor: g.tutor,
    subject: g.subject,
    group: g.group,
    form: `Form ${g.form}`,
    date: fmt(addDays(daysAgo)),
    time: timeRange(g.time),
    totalStudents: g.students,
    attend: g.students - absent,
    absent,
    ratio: (g.students - absent) / g.students,
    status: daysAgo === 0 ? 'Ongoing' : 'Completed',
  }
})

export const classAttendanceRows = attendanceRows.map((row) => ({ ...row }))

const bestAttendance = attendanceRows.reduce((a, b) => (b.ratio > a.ratio ? b : a))
const worstAttendance = attendanceRows.reduce((a, b) => (b.ratio < a.ratio ? b : a))

export const revenueRows = subscriptionBase.map((s) => ({
  id: s.id,
  student: s.student,
  start: s.start,
  end: s.end,
  plan: s.plan,
  amount: s.amount,
  method: s.method,
  status: s.paymentStatus,
}))

export const reportOverview = {
  revenue: {
    date: fmt(addDays(0)),
    amount: rm(subscriptionBase.filter((s) => s.paymentStatus === 'Paid').reduce((sum, s) => sum + s.amountValue, 0) * 11),
  },
  quizScore: pct(avg(enrollments.map((e) => e.quizValue))),
  subjectProgress: pct(avg(enrollments.map((e) => Math.round((e.quizValue + e.replayValue) / 2)))),
  replaysWatched: pct(avg(enrollments.map((e) => e.replayValue))),
  topAttendance: `${bestAttendance.group} - ${bestAttendance.form}`,
  lowAttendance: `${worstAttendance.group} - ${worstAttendance.form}`,
}

const engagementAlert = (e) => {
  if (e.attendanceValue < 75) return 'Low Attendance'
  if (e.quizValue < 60) return 'Low Quiz Score'
  if (e.replayValue < 60) return 'Low Replay Usage'
  return '-'
}

export const studentPerformanceRows = enrollments.slice(0, 10).map((e) => ({
  id: e.id,
  student: e.student,
  subject: e.subject,
  quiz: e.quizzes,
  attendance: e.attendance,
  progress: pct(Math.round((e.quizValue + e.replayValue) / 2)),
  replays: Math.round(e.replayValue / 9) + (e.id % 3),
  alert: engagementAlert(e),
}))

export const replayUsageRows = groupBase.slice(0, 10).map((g) => {
  const uploaded = g.pending === 0
  const expiryOffset = ((g.id * 3) % 13) - 4
  return {
    id: g.id,
    tutor: g.tutor,
    subject: g.subject,
    group: g.group,
    form: `Form ${g.form}`,
    uploadStatus: uploaded ? 'Uploaded' : 'Pending',
    expiry: uploaded ? fmt(addDays(expiryOffset)) : '-',
    views: uploaded ? 18 + ((g.id * 29) % 83) : 0,
    access: uploaded ? (expiryOffset < 0 ? 'Expired' : 'Active') : '-',
  }
})

export const studentsPerformance = enrollments.slice(0, 12).map((e, index) => {
  const student = students.find((s) => s.id === e.studentId)
  return {
    id: e.id,
    studentId: e.studentId,
    student: e.student,
    parentName: student.parent?.name ?? '-',
    parentEmail: student.parentEmail,
    subject: e.subject,
    group: e.group,
    form: e.form,
    quiz: e.quizzes,
    attendance: e.attendance,
    lastActive: fmtShort(addDays(-((index * 2) % 9))),
  }
})

/* ---------------------------- Customer support -------------------------- */

// [user, type, category, priority, status, days ago, message]
const TICKET_ROWS = [
  ['Priya Devi Subramaniam', 'Student', 'Payment', 'High', 'Pending', 1, 'My 9 month plan payment went through twice and I only see one receipt.'],
  ['Ahmad Rahman Bin Abdullah Long Name Example Surname', 'Parent', 'Children', 'Low', 'In Progress', 2, 'Please link my younger son to my account so I can follow his progress.'],
  ['Aisyah Binti Omar', 'Tutor', 'Replay Upload', 'Medium', 'Resolved', 4, 'The replay for last Tuesday stays on processing after the upload finished.'],
  ['Chloe Wong Xin Yi', 'Student', 'Class Access', 'High', 'Pending', 0, 'The live link for the 8:30PM Add Math class says the meeting has ended.'],
  ['Lim Kok Wei', 'Parent', 'Payment', 'Low', 'In Progress', 5, 'Can I switch from FPX to credit card for the next renewal?'],
  ['Zara Khalid', 'Student', 'Account', 'Medium', 'Resolved', 7, 'I forgot my password and the reset e-mail did not arrive.'],
  ['Rajesh Kumar Nair', 'Tutor', 'Class Access', 'Medium', 'In Progress', 3, 'Two students in Group A cannot see the notes I shared yesterday.'],
  ['Farah Khalid', 'Parent', 'Payment', 'High', 'Pending', 1, 'Requesting a refund for my daughter after the plan was cancelled.'],
]

export const tickets = TICKET_ROWS.map(([user, userType, category, priority, status, daysAgo, message], i) => ({
  id: i + 1,
  code: `TCK-${String(101 + i * 7).padStart(4, '0')}`,
  user,
  userType,
  category,
  priority,
  status,
  createdOn: fmt(addDays(-daysAgo)),
  message,
}))

/* ---------------------------- Generic form options ---------------------- */

export const accountStatusOptions = ['Active', 'Suspend']
export const subscriptionPlanOptions = ['3 Month', '6 Month', '9 Month', '12 Month']
export const subscriptionStartIso = (id) => toIso(findById(subscriptionBase, id).startDate)
