import { liveClass } from '@/data/student.js'
import { downloadPlaceholder } from '../download.js'

// Left column of "My Subjects": today's live class with notes and Zoom actions.
export default function LiveClassCard() {
  const { label, date, time, subject, topic, tutor, image } = liveClass

  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="flex items-center justify-between px-3 mb-4">
        <span className="text-[15px] text-gray-250">{label}</span>
        <span className="text-[15px] text-gray-250">{date}</span>
      </div>
      <div className="grid grid-cols-12 gap-5 border border-white rounded-[21px] p-5">
        <div className="col-span-12 lg:col-span-5">
          <div className="relative h-[170px] w-full rounded-[13px]">
            <img src={image} alt={`${subject} live class with ${tutor}`} className="h-full w-full rounded-[13px] object-cover object-top bg-gray-800" />
            <div className="absolute w-full flex items-center gap-1 rounded-b-[13px] bg-green-100 bottom-0 py-2 px-3">
              <img src="/assets/icons/clock.svg" alt="" className="size-4 shrink-0" />
              <span className="text-white text-[11px] truncate">{time}</span>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 flex min-w-0 flex-col justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-white uppercase text-[13px] font-bebas">{subject}</span>
            <span className="text-white uppercase text-[22px] font-bebas wrap-break-word">{topic}</span>
            <span className="text-white text-[15px]">{tutor}</span>
          </div>
          <button
            type="button"
            onClick={() => downloadPlaceholder('Chain_Rule_Notes', `${subject}: ${topic}`)}
            className="hover:bg-white text-white hover:text-black border border-white rounded-full text-sm px-5 py-3 cursor-pointer transition-colors"
          >
            <span className="text-[16px] font-semibold">Download Notes</span>
          </button>
        </div>
      </div>
      <a
        href="https://example.com/zoom/novalearn"
        target="_blank"
        rel="noreferrer"
        className="block text-center bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-5 py-3 w-full mt-5 cursor-pointer"
      >
        <span className="text-black text-[16px] font-semibold">Join Zoom</span>
      </a>
    </div>
  )
}
