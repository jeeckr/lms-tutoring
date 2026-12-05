export const parentProfile = {
  fullName: 'Nadia Rahman',
  nric: '820415-14-5532',
  email: 'parent@example.com',
  postcode: '50480',
  password: 'password123',
  language: 'English',
  createdAt: 'Jan 2024',
}

// Each child has per-subject progress and a short attendance log (dates relative to today).
const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export const children = [
  {
    id: 'amir',
    name: 'Amir Syamil Izzuddin',
    grade: 'Form 5 (2026)',
    avatar: '/assets/images/people/tutor-2.svg',
    attendanceRate: 92,
    subjects: [
      { name: 'Add Math', tutor: 'Mr. Farid Hakim', progress: 78 },
      { name: 'Physics', tutor: 'Ms. Liyana Roslan', progress: 64 },
      { name: 'Chemistry', tutor: 'Dr. Kavitha Nair', progress: 85 },
    ],
    attendance: [
      { date: daysAgo(1), subject: 'Add Math', topic: 'Probability Distributions', status: 'Present' },
      { date: daysAgo(3), subject: 'Physics', topic: 'Projectile Motion', status: 'Present' },
      { date: daysAgo(5), subject: 'Chemistry', topic: 'Organic Reactions', status: 'Late' },
      { date: daysAgo(8), subject: 'Add Math', topic: 'Differentiation', status: 'Present' },
      { date: daysAgo(10), subject: 'Physics', topic: 'Electromagnetism', status: 'Absent' },
    ],
  },
  {
    id: 'shofea',
    name: 'Shofea Nurin',
    grade: 'Form 2 (2026)',
    avatar: '/assets/images/people/tutor-5.svg',
    attendanceRate: 100,
    subjects: [
      { name: 'English', tutor: 'Ms. Sofia Marzuki', progress: 91 },
      { name: 'Science', tutor: 'Mr. Daniel Tan', progress: 72 },
    ],
    attendance: [
      { date: daysAgo(2), subject: 'English', topic: 'Essay Structure', status: 'Present' },
      { date: daysAgo(4), subject: 'Science', topic: 'Cell Division', status: 'Present' },
      { date: daysAgo(9), subject: 'English', topic: 'Reading Comprehension', status: 'Present' },
    ],
  },
  {
    id: 'hafiz',
    name: 'Hafiz Nurin',
    grade: 'Year 5 (2026)',
    avatar: '/assets/images/people/tutor-4.svg',
    attendanceRate: 83,
    subjects: [
      { name: 'Maths', tutor: 'Dr. Kavitha Nair', progress: 58 },
      { name: 'Bahasa Melayu', tutor: 'Mr. Hazim Zulkifli', progress: 69 },
    ],
    attendance: [
      { date: daysAgo(1), subject: 'Maths', topic: 'Fractions', status: 'Late' },
      { date: daysAgo(6), subject: 'Bahasa Melayu', topic: 'Karangan Naratif', status: 'Present' },
      { date: daysAgo(7), subject: 'Maths', topic: 'Decimals', status: 'Absent' },
    ],
  },
]

export const years = ['2025', '2026']

export const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export const languages = ['English', 'Bahasa Melayu']

export const preferenceOptions = [
  {
    key: 'whatsapp',
    title: 'WhatsApp Report',
    description: 'Get class updates via WhatsApp',
    icon: 'logos:whatsapp-icon',
    defaultOn: true,
  },
  {
    key: 'email',
    title: 'Email Alert',
    description: 'Get class updates via email',
    icon: 'mdi:email-outline',
    defaultOn: false,
  },
]
