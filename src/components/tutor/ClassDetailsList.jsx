import { Link } from 'react-router-dom'
import { formatLongDate, statusByKey } from '@/data/tutor.js'
import { Truncate } from './DataTable.jsx'

function ClassDetailItem({ item }) {
  const status = statusByKey[item.status]
  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="shrink-0">{item.group}</span>
          <span className={`w-[110px] shrink-0 inline-flex items-center justify-center px-2 py-1.5 text-sm font-medium rounded-full ${status.pill}`}>
            {status.label}
          </span>
        </div>
        <span className="shrink-0">{item.form}</span>
      </div>
      <div className="w-full flex items-center gap-3 mb-3">
        <img src="/assets/icons/clock.svg" alt="" className="size-4" />
        <span className="text-gray-200 text-[13px]">{item.time}</span>
        <span className="text-gray-200 text-[13px]">· {item.subject}</span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <Truncate className="min-w-0 flex-1">{item.topic}</Truncate>
        <Link
          to={item.viewTo}
          className="shrink-0 bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 cursor-pointer w-[110px] lg:w-[150px]"
        >
          <span className="text-black text-[16px] font-semibold">View</span>
        </Link>
      </div>
    </div>
  )
}

// Classes held on the selected calendar day.
export default function ClassDetailsList({ events, date }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-5">
        <span className="text-[#6B6B6B]">Class Details ({events.length} {events.length === 1 ? 'class' : 'classes'})</span>
        <span className="text-[#6B6B6B] text-right">{date ? formatLongDate(date) : '-'}</span>
      </div>
      {events.length === 0 && (
        <p className="rounded-[14px] border border-white/10 px-5 py-10 text-center text-gray-200">
          No classes on this day. Pick a coloured date on the calendar.
        </p>
      )}
      {events.map((item, index) => (
        <div
          key={item.id}
          className={index < events.length - 1 ? 'flex flex-col border-b border-white/10 pb-5 mb-5' : 'flex flex-col'}
        >
          <ClassDetailItem item={item} />
        </div>
      ))}
    </div>
  )
}
