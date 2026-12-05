import PortalLayout from '@/components/layout/PortalLayout.jsx'
import PageHeader from '@/components/layout/PageHeader.jsx'
import { STUDENT_VECTOR } from '@/data/student.js'

// Common frame of every student screen: navbar, illustrated header with breadcrumb,
// divided content sections and the footer.
export default function StudentShell({ eyebrow = 'Student', title, parent, current, children }) {
  const breadcrumb = parent ? (
    <>
      <span>{parent}</span>
      <span className="text-white">&gt; {current}</span>
    </>
  ) : null

  return (
    <PortalLayout profileLabel="Student Profile" homeTo="/student/dashboard" footer>
      <PageHeader eyebrow={eyebrow} title={title} image={STUDENT_VECTOR} breadcrumb={breadcrumb} />
      <div className="space-y-10 divide-y divide-zinc-700">{children}</div>
    </PortalLayout>
  )
}
