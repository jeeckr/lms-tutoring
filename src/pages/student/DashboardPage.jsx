import PortalLayout from '@/components/layout/PortalLayout.jsx'
import PageHeader from '@/components/layout/PageHeader.jsx'
import UpcomingClassesSection from '@/components/student/dashboard/UpcomingClassesSection.jsx'
import StillToDoSection from '@/components/student/dashboard/StillToDoSection.jsx'
import ReplayVideosSection from '@/components/student/dashboard/ReplayVideosSection.jsx'
import StudentLogSection from '@/components/student/dashboard/StudentLogSection.jsx'
import { STUDENT_VECTOR } from '@/data/student.js'

export default function DashboardPage() {
  return (
    <PortalLayout profileLabel="Student Profile" homeTo="/student/dashboard" footer>
      <PageHeader eyebrow="Student Dashboard" title="Welcome Back!" image={STUDENT_VECTOR} />
      <div className="space-y-10 divide-y divide-zinc-700">
        <div className="w-full pt-10 pb-10">
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-12 md:col-span-12 lg:col-span-8 pr-5 border-r border-gray-510">
              <UpcomingClassesSection />
              <StillToDoSection />
            </div>
            <ReplayVideosSection />
          </div>
        </div>
        <StudentLogSection />
      </div>
    </PortalLayout>
  )
}
