import { Link } from 'react-router-dom'
import { classDetail } from '@/data/student.js'
import { downloadPlaceholder } from '../download.js'

const variants = {
  replay: {
    message: 'This class has ended. Watch the replay',
    label: 'Replay Class',
    labelClass: 'text-[#444444]',
  },
  upcoming: {
    message: 'This class has not started yet. Come back at the class time',
    label: 'UPCOMING CLASS',
    labelClass: 'text-blue-200',
  },
}

// Top card of the class detail page: thumbnail, status message and actions.
export default function ClassHero({ variant }) {
  const { message, label, labelClass } = variants[variant]

  return (
    <div className="flex flex-col sm:flex-row gap-8 border border-white rounded-[21px] p-6 sm:p-8">
      <div className="relative h-[170px] w-full sm:w-[150px] shrink-0 rounded-[13px]">
        <img
          src={classDetail.image}
          alt={`${classDetail.subject} class with ${classDetail.tutor}`}
          className="h-full w-full rounded-[13px] object-cover object-top bg-gray-800"
        />
        <div className="absolute w-full flex items-center gap-2 rounded-b-[13px] bg-gray-800 bottom-0 py-2 px-2">
          <img src="/assets/icons/clock.svg" alt="" className="size-4 shrink-0" />
          <span className="text-white text-[12px] truncate">{classDetail.date}</span>
        </div>
      </div>
      <div className="flex min-w-0 w-full flex-col justify-between gap-5">
        <div className="flex flex-col">
          <div className="inline-flex items-center bg-[#181818] px-4 py-2 font-medium text-gray-500 text-[15px] rounded-[9px] mb-4">
            {message}
          </div>
          <span className={`${labelClass} text-[22px] uppercase font-bebas`}>{label}</span>
          <span className="text-white text-[15px]">{classDetail.subject} with {classDetail.tutor}</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-5">
          <Link
            to="/student/quiz?id=1"
            className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full lg:w-[185px] cursor-pointer"
          >
            <span className="text-black text-[16px] font-semibold">Quiz</span>
          </Link>
          <button
            type="button"
            onClick={() => downloadPlaceholder('Differentiation_Notes', `${classDetail.subject} class notes`)}
            className="border border-white hover:bg-white text-white hover:text-black rounded-full text-sm px-5 py-3 w-full lg:w-[185px] cursor-pointer transition-colors"
          >
            <span className="text-[16px] font-semibold">Download Notes</span>
          </button>
        </div>
      </div>
    </div>
  )
}
