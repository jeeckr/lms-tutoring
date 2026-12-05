import { Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import authRoutes from '@/routes/auth.jsx'
import parentRoutes from '@/routes/parent.jsx'
import studentRoutes from '@/routes/student.jsx'
import tutorRoutes from '@/routes/tutor.jsx'
import adminRoutes from '@/routes/admin.jsx'
import NotFound from '@/pages/NotFound.jsx'

const groups = [authRoutes, parentRoutes, studentRoutes, tutorRoutes, adminRoutes]

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-primary" />}>
      <Routes>
        <Route path="/" element={<Navigate to="/login/email" replace />} />
        {groups.flat().map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
