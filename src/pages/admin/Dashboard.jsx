import AdminLayout from '@/components/layout/AdminLayout.jsx'
import ActiveSubscriptionCard from '@/components/admin/ActiveSubscriptionCard.jsx'
import PerformanceOverviewCard from '@/components/admin/PerformanceOverviewCard.jsx'
import ReplayPendingCard from '@/components/admin/ReplayPendingCard.jsx'
import TotalUsersCard from '@/components/admin/TotalUsersCard.jsx'
import UpcomingClassesTable from '@/components/admin/UpcomingClassesTable.jsx'
import { dashboardStats, replayPending, studentPerformanceOverview, upcomingClassesToday, upcomingDate } from '@/data/admin.js'

export default function Dashboard() {
  return (
    <AdminLayout pageTitle="Dashboard Overview">
      <div className="space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TotalUsersCard stats={dashboardStats} moreTo="/admin/users/students" />
          </div>
          <ActiveSubscriptionCard total={dashboardStats.activeSubscriptions} moreTo="/admin/subscriptions" />
        </div>

        <hr className="border-[#3A3A3A]" />

        <UpcomingClassesTable classes={upcomingClassesToday} date={upcomingDate} moreTo="/admin/classes" />

        <hr className="border-[#3A3A3A]" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ReplayPendingCard
            days={replayPending.days}
            group={replayPending.group}
            subject={replayPending.subject}
            fullTo="/admin/study-materials/replay-video"
          />
          <PerformanceOverviewCard overview={studentPerformanceOverview} allTo="/admin/students-performance" />
        </div>
      </div>
    </AdminLayout>
  )
}
