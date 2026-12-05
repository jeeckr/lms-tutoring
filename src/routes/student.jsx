import { lazy } from 'react'

// Student portal. Paths start with /student
const DashboardPage = lazy(() => import('@/pages/student/DashboardPage.jsx'))
const MySubjectPage = lazy(() => import('@/pages/student/MySubjectPage.jsx'))
const ClassDetailPage = lazy(() => import('@/pages/student/ClassDetailPage.jsx'))
const QuizIntroPage = lazy(() => import('@/pages/student/QuizIntroPage.jsx'))
const QuizAttemptPage = lazy(() => import('@/pages/student/QuizAttemptPage.jsx'))
const QuizResultPage = lazy(() => import('@/pages/student/QuizResultPage.jsx'))
const QuizAnswersPage = lazy(() => import('@/pages/student/QuizAnswersPage.jsx'))
const ProfilePage = lazy(() => import('@/pages/student/ProfilePage.jsx'))
const SubjectDetailsPage = lazy(() => import('@/pages/student/SubjectDetailsPage.jsx'))
const EnrolmentTypePage = lazy(() => import('@/pages/student/EnrolmentTypePage.jsx'))
const EnrolmentClassesPage = lazy(() => import('@/pages/student/EnrolmentClassesPage.jsx'))
const EnrolmentTimetablePage = lazy(() => import('@/pages/student/EnrolmentTimetablePage.jsx'))
const EnrolmentSummaryPage = lazy(() => import('@/pages/student/EnrolmentSummaryPage.jsx'))
const EnrolmentPaymentPage = lazy(() => import('@/pages/student/EnrolmentPaymentPage.jsx'))

const routes = [
  { path: '/student/dashboard', element: <DashboardPage /> },
  { path: '/student/my-subject', element: <MySubjectPage /> },
  { path: '/student/my-subject/replay-class', element: <ClassDetailPage variant="replay" /> },
  { path: '/student/my-subject/upcoming-class', element: <ClassDetailPage variant="upcoming" /> },
  { path: '/student/quiz', element: <QuizIntroPage /> },
  { path: '/student/quiz/attempt', element: <QuizAttemptPage /> },
  { path: '/student/quiz/result', element: <QuizResultPage /> },
  { path: '/student/quiz/answers', element: <QuizAnswersPage /> },
  { path: '/student/profile', element: <ProfilePage /> },
  { path: '/student/subject-details', element: <SubjectDetailsPage /> },
  { path: '/student/enrolment', element: <EnrolmentTypePage /> },
  { path: '/student/enrolment/classes', element: <EnrolmentClassesPage /> },
  { path: '/student/enrolment/timetable', element: <EnrolmentTimetablePage /> },
  { path: '/student/enrolment/summary', element: <EnrolmentSummaryPage /> },
  { path: '/student/enrolment/payment', element: <EnrolmentPaymentPage /> },
]

export default routes
