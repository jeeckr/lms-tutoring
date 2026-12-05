import AdminLayout from '@/components/layout/AdminLayout.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import ReportCard, { ReportMetric } from '@/components/admin/ReportCard.jsx'
import { reportOverview } from '@/data/admin.js'

export default function ReportOverview() {
  const data = reportOverview

  return (
    <AdminLayout>
      <PageHeading title="Report" />
      <div className="space-y-10 divide-y divide-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-4 gap-8">
          <ReportCard className="lg:col-span-1" title="Revenue" actionLabel="View Subscription" to="/admin/report/revenue">
            <p className="text-gray-200 mt-3">{data.revenue.date}</p>
            <p className="text-green-100 text-xl font-semibold mt-1">{data.revenue.amount}</p>
          </ReportCard>

          <ReportCard
            className="lg:col-span-2"
            title="Student Performance"
            actionLabel="View Performance"
            to="/admin/report/student-performance"
          >
            <div className="grid grid-cols-2 gap-5 mt-4">
              <ReportMetric label="Quiz Score" icon="quiz" value={data.quizScore} />
              <ReportMetric label="Subject Progress" icon="books" value={data.subjectProgress} />
            </div>
          </ReportCard>

          <ReportCard className="lg:col-span-1" title="Replay Usage" actionLabel="View Report" to="/admin/report/replay-usage">
            <ReportMetric label="Replays Watched" icon="replay" value={data.replaysWatched} className="mt-1" />
          </ReportCard>

          <ReportCard
            className="lg:col-span-2"
            title="Class Attendance"
            actionLabel="View Attendance"
            to="/admin/report/class-attendance"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              <div>
                <p className="text-gray-300 text-sm">Top Class Attendance</p>
                <p className="text-white font-semibold mt-1">{data.topAttendance}</p>
              </div>
              <div>
                <p className="text-gray-300 text-sm">Low Class Attendance</p>
                <p className="text-white font-semibold mt-1">{data.lowAttendance}</p>
              </div>
            </div>
          </ReportCard>
        </div>
      </div>
    </AdminLayout>
  )
}
