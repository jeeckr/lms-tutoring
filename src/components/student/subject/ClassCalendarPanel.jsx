import ClassStatusCalendar from './ClassStatusCalendar.jsx'
import { classStatuses } from '@/data/student.js'

function StatusLegend() {
  return (
    <div className="rounded-[21px] border border-black w-auto">
      <div className="px-5 py-3 rounded-t-[21px] bg-black">
        <span className="text-white text-[15px]">Class Status</span>
      </div>
      <div className="grid grid-cols-12 p-5 gap-5">
        {classStatuses.map((status) => (
          <div key={status.label} className="col-span-6">
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full ${status.dot}`} />
              <span className={`${status.text} text-[15px]`}>{status.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Right column of "My Subjects": status legend + month calendar.
export default function ClassCalendarPanel() {
  return (
    <div className="col-span-12 lg:col-span-8">
      <div className="grid grid-cols-12 gap-5 bg-gray-800 rounded-[21px] p-6">
        <div className="col-span-12 lg:col-span-5">
          <div className="flex items-center gap-3 mb-6">
            <img src="/assets/icons/calendar.svg" alt="" className="size-6" />
            <h6 className="text-[20px] text-gray-100 font-semibold">Calendar</h6>
          </div>
          <StatusLegend />
        </div>
        <div className="col-span-12 lg:col-span-7">
          <ClassStatusCalendar />
        </div>
      </div>
    </div>
  )
}
