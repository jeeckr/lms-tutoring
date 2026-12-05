import { lazy } from 'react'

// Public pages: landing + sign up / login flow.
const LandingPage = lazy(() => import('@/pages/auth/LandingPage.jsx'))
const CreateAccountPage = lazy(() => import('@/pages/auth/CreateAccountPage.jsx'))
const SignUpPage = lazy(() => import('@/pages/auth/SignUpPage.jsx'))
const VerifyEmailPage = lazy(() => import('@/pages/auth/VerifyEmailPage.jsx'))
const AccountTypePage = lazy(() => import('@/pages/auth/AccountTypePage.jsx'))
const CreateParentAccountPage = lazy(() => import('@/pages/auth/CreateParentAccountPage.jsx'))
const CreateStudentAccountPage = lazy(() => import('@/pages/auth/CreateStudentAccountPage.jsx'))
const CreateTutorAccountPage = lazy(() => import('@/pages/auth/CreateTutorAccountPage.jsx'))
const ParentAccountSuccessPage = lazy(() => import('@/pages/auth/ParentAccountSuccessPage.jsx'))
const StudentAccountSuccessPage = lazy(() => import('@/pages/auth/StudentAccountSuccessPage.jsx'))
const TutorAccountSuccessPage = lazy(() => import('@/pages/auth/TutorAccountSuccessPage.jsx'))
const LoginPage = lazy(() => import('@/pages/auth/LoginPage.jsx'))
const LoginEmailPage = lazy(() => import('@/pages/auth/LoginEmailPage.jsx'))
const LoginVerificationPage = lazy(() => import('@/pages/auth/LoginVerificationPage.jsx'))
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage.jsx'))
const ResetPasswordPage = lazy(() => import('@/pages/auth/ResetPasswordPage.jsx'))
const PasswordSuccessPage = lazy(() => import('@/pages/auth/PasswordSuccessPage.jsx'))

const routes = [
  { path: '/home', element: <LandingPage /> },
  { path: '/create-account', element: <CreateAccountPage /> },
  { path: '/sign-up', element: <SignUpPage /> },
  { path: '/verify-email', element: <VerifyEmailPage /> },
  { path: '/account-type', element: <AccountTypePage /> },
  { path: '/create-parent-account', element: <CreateParentAccountPage /> },
  { path: '/create-student-account', element: <CreateStudentAccountPage /> },
  { path: '/create-tutor-account', element: <CreateTutorAccountPage /> },
  { path: '/parent-account-success', element: <ParentAccountSuccessPage /> },
  { path: '/student-account-success', element: <StudentAccountSuccessPage /> },
  { path: '/tutor-account-success', element: <TutorAccountSuccessPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/login/email', element: <LoginEmailPage /> },
  { path: '/login/verify', element: <LoginVerificationPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { path: '/reset-password', element: <ResetPasswordPage /> },
  { path: '/password-success', element: <PasswordSuccessPage /> },
]

export default routes
