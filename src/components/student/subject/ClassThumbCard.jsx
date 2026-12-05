import { Link } from 'react-router-dom'

// Class preview card: tutor illustration, subject + topic, level + tutor and a coloured date strip.
export default function ClassThumbCard({
  item,
  to,
  className = '',
  footerClass = 'bg-gray-800 p-4',
  dateClass = 'text-white',
}) {
  const body = (
    <>
      <div className="relative p-2">
        <img
          src={item.image}
          alt={`Class with ${item.tutor}`}
          className="w-full h-[170px] object-cover object-top rounded-[13px] bg-gray-800"
        />
        {item.status && (
          <span className={`absolute top-4 left-4 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase text-black ${item.footer ?? 'bg-white'}`}>
            {item.status}
          </span>
        )}
      </div>
      <div className="px-4 py-3 flex flex-col gap-0.5 flex-1">
        <span className="text-white text-[15px] font-semibold truncate" title={`${item.subject}: ${item.topic}`}>{item.subject}</span>
        <span className="text-gray-75 text-[12px] truncate" title={item.topic}>{item.topic}</span>
        <span className="text-gray-200 text-[12px] mt-1 truncate">{item.level}</span>
        <span className="text-white text-[13px] truncate">{item.tutor}</span>
      </div>
      <div className={`w-full flex items-center gap-3 rounded-b-[21px] px-4 py-3 ${footerClass}`}>
        <img src="/assets/icons/clock.svg" alt="" className="size-4 shrink-0" />
        <span className={`${dateClass} text-[12px] truncate`}>{item.date}</span>

      </div>
    </>
  )
  const cls = `flex flex-col min-w-0 bg-gray-900 rounded-[21px] text-white ${className}`

  return to ? (
    <Link to={to} className={`${cls} hover:ring-2 hover:ring-white/50 transition`}>{body}</Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}
