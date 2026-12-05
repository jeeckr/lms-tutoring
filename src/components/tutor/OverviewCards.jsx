import { Link } from 'react-router-dom'
import { performanceOverview, subscriptionOverview } from '@/data/tutor.js'

const pillLink =
  'block bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full cursor-pointer'

function OverviewCard({ title, className = '', children }) {
  return (
    <div className="col-span-12 lg:col-span-6">
      <div className={`rounded-[21px] border border-white ${className}`}>
        <div className="rounded-t-[21px] bg-[#2C2C2C] p-5 text-center">
          <span>{title}</span>
        </div>
        {children}
      </div>
    </div>
  )
}

export function PerformanceOverview() {
  return (
    <OverviewCard title="Students Performance Overview" className="h-full">
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-6 px-2 lg:px-5">
          {performanceOverview.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-gray-200">{stat.label}</span>
              <span className="text-[#EAEAEA]">{stat.value}</span>
            </div>
          ))}
        </div>
        <Link to="/tutor/student-performance" className={pillLink}>
          <span className="text-black text-[16px] font-semibold">View Detailed Report</span>
        </Link>
      </div>
    </OverviewCard>
  )
}

export function SubscriptionOverview() {
  return (
    <OverviewCard title="Students Subscription Overview">
      <div className="grid grid-cols-12 gap-5 p-4">
        <div className="col-span-12 lg:col-span-5 lg:border-r border-white/10">
          <div className="flex flex-col items-center justify-center text-center px-5 p-4">
            <span className="text-white">Total Students Enrolled</span>
            <span className="text-white text-[60px]">{subscriptionOverview.total}</span>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div className="flex flex-col justify-between h-full">
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-6 px-2 lg:px-5">
              {subscriptionOverview.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-gray-200">{stat.label}</span>
                  <span className={stat.className}>{stat.value}</span>
                </div>
              ))}
            </div>
            <Link to="/tutor/student-subscription" className={pillLink}>
              <span className="text-black text-[16px] font-semibold">View Enrolment List</span>
            </Link>
          </div>
        </div>
      </div>
    </OverviewCard>
  )
}
