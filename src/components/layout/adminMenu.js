// Admin sidebar structure. Paths are the routes registered in src/routes/admin.jsx.
export const adminMenu = [
  { key: 'dashboard', label: 'Dashboard', icon: 'solar:home-2-bold', to: '/admin/dashboard' },
  {
    key: 'user-management',
    label: 'User Management',
    icon: 'solar:users-group-rounded-bold',
    children: [
      { key: 'students', label: 'Students', to: '/admin/users/students' },
      { key: 'parents', label: 'Parents', to: '/admin/users/parents' },
      { key: 'tutors', label: 'Tutors', to: '/admin/users/tutors' },
    ],
  },
  { key: 'subscriptions', label: 'Subscriptions', icon: 'solar:card-bold', to: '/admin/subscriptions' },
  { key: 'classes', label: 'Classes', icon: 'solar:book-2-bold', to: '/admin/classes' },
  {
    key: 'study-materials',
    label: 'Study Materials',
    icon: 'solar:folder-with-files-bold',
    children: [
      { key: 'replay-video', label: 'Replay Video', to: '/admin/study-materials/replay-video' },
      { key: 'notes', label: 'Notes & Materials', to: '/admin/study-materials/notes' },
    ],
  },
  { key: 'students-performance', label: 'Students Performance', icon: 'solar:chart-2-bold', to: '/admin/students-performance' },
  { key: 'report', label: 'Report', icon: 'solar:document-text-bold', to: '/admin/report' },
  { key: 'customer-support', label: 'Customer Support', icon: 'solar:headphones-round-bold', to: '/admin/customer-support' },
]
