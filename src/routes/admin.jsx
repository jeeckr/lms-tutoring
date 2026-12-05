import { lazy } from 'react'

// Admin panel. Paths start with /admin
const page = (loader) => {
  const Page = lazy(loader)
  return <Page />
}

// Screens reused by several routes (different props) are lazy-loaded once.
const UserForm = lazy(() => import('@/pages/admin/UserForm.jsx'))
const ClassForm = lazy(() => import('@/pages/admin/ClassForm.jsx'))
const SubscriptionForm = lazy(() => import('@/pages/admin/SubscriptionForm.jsx'))
const MaterialList = lazy(() => import('@/pages/admin/MaterialList.jsx'))
const MaterialDetail = lazy(() => import('@/pages/admin/MaterialDetail.jsx'))

const routes = [
  { path: '/admin/dashboard', element: page(() => import('@/pages/admin/Dashboard.jsx')) },

  // Users
  { path: '/admin/users/students', element: page(() => import('@/pages/admin/StudentList.jsx')) },
  { path: '/admin/users/students/new', element: <UserForm role="student" mode="add" /> },
  { path: '/admin/users/students/:studentId', element: page(() => import('@/pages/admin/StudentDetail.jsx')) },
  { path: '/admin/users/students/:userId/edit', element: <UserForm role="student" mode="edit" /> },
  {
    path: '/admin/users/students/:studentId/subjects/:subjectId',
    element: page(() => import('@/pages/admin/StudentSubjectDetail.jsx')),
  },
  { path: '/admin/users/parents', element: page(() => import('@/pages/admin/ParentList.jsx')) },
  { path: '/admin/users/parents/new', element: <UserForm role="parent" mode="add" /> },
  { path: '/admin/users/parents/:parentId', element: page(() => import('@/pages/admin/ParentDetail.jsx')) },
  { path: '/admin/users/parents/:userId/edit', element: <UserForm role="parent" mode="edit" /> },
  {
    path: '/admin/users/parents/:parentId/children/:childId',
    element: page(() => import('@/pages/admin/ParentChildDetail.jsx')),
  },
  { path: '/admin/users/tutors', element: page(() => import('@/pages/admin/TutorList.jsx')) },
  { path: '/admin/users/tutors/new', element: <UserForm role="tutor" mode="add" /> },
  { path: '/admin/users/tutors/:tutorId', element: page(() => import('@/pages/admin/TutorDetail.jsx')) },
  { path: '/admin/users/tutors/:userId/edit', element: <UserForm role="tutor" mode="edit" /> },
  {
    path: '/admin/users/tutors/:tutorId/replays/:groupId',
    element: page(() => import('@/pages/admin/TutorReplayDetail.jsx')),
  },

  // Subscriptions
  { path: '/admin/subscriptions', element: page(() => import('@/pages/admin/SubscriptionList.jsx')) },
  { path: '/admin/subscriptions/new', element: <SubscriptionForm mode="add" /> },
  { path: '/admin/subscriptions/:subscriptionId', element: page(() => import('@/pages/admin/SubscriptionDetail.jsx')) },
  { path: '/admin/subscriptions/:subscriptionId/edit', element: <SubscriptionForm mode="edit" /> },

  // Classes
  { path: '/admin/classes', element: page(() => import('@/pages/admin/ClassList.jsx')) },
  { path: '/admin/classes/new', element: <ClassForm mode="add" /> },
  { path: '/admin/classes/:classId', element: page(() => import('@/pages/admin/ClassDetail.jsx')) },
  { path: '/admin/classes/:classId/edit', element: <ClassForm mode="edit" /> },

  // Study materials
  { path: '/admin/study-materials/replay-video', element: <MaterialList kind="replay" /> },
  { path: '/admin/study-materials/replay-video/:groupId', element: <MaterialDetail kind="replay" /> },
  { path: '/admin/study-materials/notes', element: <MaterialList kind="notes" /> },
  { path: '/admin/study-materials/notes/:groupId', element: <MaterialDetail kind="notes" /> },

  // Students performance, reports, support
  { path: '/admin/students-performance', element: page(() => import('@/pages/admin/StudentsPerformance.jsx')) },
  { path: '/admin/report', element: page(() => import('@/pages/admin/ReportOverview.jsx')) },
  { path: '/admin/report/revenue', element: page(() => import('@/pages/admin/ReportRevenue.jsx')) },
  {
    path: '/admin/report/student-performance',
    element: page(() => import('@/pages/admin/ReportStudentPerformance.jsx')),
  },
  { path: '/admin/report/replay-usage', element: page(() => import('@/pages/admin/ReportReplayUsage.jsx')) },
  { path: '/admin/report/class-attendance', element: page(() => import('@/pages/admin/ReportClassAttendance.jsx')) },
  { path: '/admin/customer-support', element: page(() => import('@/pages/admin/CustomerSupport.jsx')) },
]

export default routes
