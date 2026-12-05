import { lazy } from 'react'

// Parent portal. Paths start with /parent
const ParentHomePage = lazy(() => import('@/pages/parent/ParentHomePage.jsx'))
const ParentProfilePage = lazy(() => import('@/pages/parent/ParentProfilePage.jsx'))

const routes = [
  { path: '/parent/home', element: <ParentHomePage /> },
  { path: '/parent/profile', element: <ParentProfilePage /> },
]

export default routes
