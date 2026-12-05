import { Link } from 'react-router-dom'
import { SAMPLE_IMAGE, classDetail } from '@/data/student.js'

const variants = {
  replay: {
    message: 'This class lives has ended. Watch the replay',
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
    <div className="flex gap-8 border border-white rounded-[21px] p-8">
      <div className="relative h-[170px] w-[200px] lg:w-[150px] rounded-[13px]">
        <img src={SAMPLE_IMAGE} alt={`${classDetail.subject} class`} className="h-full w-full rounded-[13px] object-cover" />
        <div className="absolute w-full flex items-center gap-3 rounded-b-[13px] bg-gray-800 bottom-0 py-2 px-2">
          <img src="/assets/icons/clock.svg" alt="" className="size-4" />
          <span className="text-white text-[12px]">{classDetail.date}</span>
        </div>
      </div>
      <div className="flex flex-col justify-between w-full">
        <div className="flex flex-col">
          <div className="inline-flex items-center bg-[#181818] px-4 py-2 font-medium text-gray-500 text-[15px] rounded-[9px] mb-4">
            {message}
          </div>
          <span className={`${labelClass} text-[22px] uppercase font-bebas`}>{label}</span>
        </div>
        <div className="flex flex-row gap-5">
          <Link
            to="/student/quiz"
            className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full lg:w-[185px] cursor-pointer"
          >
            <span className="text-black text-[16px] font-semibold">Quiz</span>
          </Link>
          <button
            type="button"
            className="border border-white hover:bg-white text-white hover:text-black rounded-full text-sm px-5 py-3 w-full lg:w-[185px] cursor-pointer"
          >
            <span className="text-[16px] font-semibold">Download Notes</span>
          </button>
        </div>
      </div>
    </div>
  )
}
