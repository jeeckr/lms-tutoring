import { lazy } from 'react'

const DashboardPage = lazy(() => import('@/pages/tutor/DashboardPage.jsx'))
const ClassesPage = lazy(() => import('@/pages/tutor/ClassesPage.jsx'))
const ClassDetailPage = lazy(() => import('@/pages/tutor/ClassDetailPage.jsx'))
const ScheduleClassPage = lazy(() => import('@/pages/tutor/ScheduleClassPage.jsx'))
const UploadReplayPage = lazy(() => import('@/pages/tutor/UploadReplayPage.jsx'))
const UploadNotesPage = lazy(() => import('@/pages/tutor/UploadNotesPage.jsx'))
const CreateQuizPage = lazy(() => import('@/pages/tutor/CreateQuizPage.jsx'))
const StudentPerformancePage = lazy(() => import('@/pages/tutor/StudentPerformancePage.jsx'))
const StudentDetailPage = lazy(() => import('@/pages/tutor/StudentDetailPage.jsx'))
const StudentSubscriptionPage = lazy(() => import('@/pages/tutor/StudentSubscriptionPage.jsx'))
const SubscriptionDetailPage = lazy(() => import('@/pages/tutor/SubscriptionDetailPage.jsx'))

// Tutor portal. Paths start with /tutor
const routes = [
  { path: '/tutor/dashboard', element: <DashboardPage /> },
  { path: '/tutor/classes', element: <ClassesPage /> },
  { path: '/tutor/classes/:classId', element: <ClassDetailPage /> },
  { path: '/tutor/schedule-class', element: <ScheduleClassPage /> },
  { path: '/tutor/schedule-class/edit', element: <ScheduleClassPage editing /> },
  { path: '/tutor/upload-replay', element: <UploadReplayPage /> },
  { path: '/tutor/upload-notes', element: <UploadNotesPage /> },
  { path: '/tutor/upload-notes/edit', element: <UploadNotesPage editing /> },
  { path: '/tutor/create-quiz', element: <CreateQuizPage /> },
  { path: '/tutor/create-quiz/edit', element: <CreateQuizPage editing /> },
  { path: '/tutor/student-performance', element: <StudentPerformancePage /> },
  { path: '/tutor/student-performance/:studentId', element: <StudentDetailPage /> },
  { path: '/tutor/student-subscription', element: <StudentSubscriptionPage /> },
  { path: '/tutor/student-subscription/:studentId', element: <SubscriptionDetailPage /> },
]

export default routes
