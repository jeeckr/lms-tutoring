export const parentProfile = {
  fullName: 'Nadia Example Rahman',
  nric: '000000-00-0000',
  email: 'parent@example.com',
  postcode: '00000',
  password: 'password123',
  language: 'English',
  createdAt: 'Jan 2024',
}

export const children = [
  { id: 'amir', name: 'Amir Example Long Name Syamil Bin Example Izzuddin', grade: 'Form 5 (2025)' },
  { id: 'shofea', name: 'Shofea', grade: 'Form 5 (2025)' },
]

export const years = ['2025', '2026']

export const months = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

export const languages = ['Indonesia', 'English']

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
