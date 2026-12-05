import { Link } from 'react-router-dom'
import { SAMPLE_IMAGE } from '@/data/student.js'

// Class preview card: image, level + tutor and a coloured date strip.
export default function ClassThumbCard({
  item,
  to,
  className = '',
  footerClass = 'bg-gray-800 p-4',
  dateClass = 'text-white',
}) {
  const body = (
    <>
      <div className="flex justify-center p-2">
        <img
          src={SAMPLE_IMAGE}
          alt={`Class with ${item.tutor}`}
          className="w-full lg:w-[225px] h-full lg:h-[192px] rounded-[13px]"
        />
      </div>
      <div className="px-4 py-3 flex flex-col">
        <span className="text-gray-200 text-[12px]">{item.level}</span>
        <span className="text-white text-[15px]">{item.tutor}</span>
      </div>
      <div className={`w-full flex items-center gap-3 rounded-b-[21px] ${footerClass}`}>
        <img src="/assets/icons/clock.svg" alt="" className="size-4" />
        <span className={`${dateClass} text-[12px]`}>{item.date}</span>
      </div>
    </>
  )
  const cls = `bg-gray-900 rounded-[21px] text-white ${className}`

  return to ? (
    <Link to={to} className={cls}>{body}</Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}
