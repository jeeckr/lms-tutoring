import { classDetails, classDetailsDate } from '@/data/tutor.js'

function ClassDetailItem({ item }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span>{item.group}</span>
          <span className="w-[150px] inline-flex items-center justify-center bg-green-100 px-2 py-2 font-medium text-black rounded-full">
            {item.status}
          </span>
        </div>
        <span>{item.form}</span>
      </div>
      <div className="w-full flex items-center gap-3 mb-3">
        <img src="/assets/icons/clock.svg" alt="" className="size-4" />
        <span className="text-gray-200 text-[13px]">{item.time}</span>
      </div>
      <div className="flex items-center justify-between">
        <span>{item.topic}</span>
        <button
          type="button"
          className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-5 py-3 cursor-pointer w-full lg:w-[150px]"
        >
          <span className="text-black text-[16px] font-semibold">View</span>
        </button>
      </div>
    </div>
  )
}

// Classes held on the selected calendar day.
export default function ClassDetailsList() {
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <span className="text-[#4B4B4B]">Class Details ({classDetails.length} classes)</span>
        <span className="text-[#4B4B4B]">{classDetailsDate}</span>
      </div>
      {classDetails.map((item, index) => (
        <div
          key={item.id}
          className={index < classDetails.length - 1 ? 'flex flex-col border-b border-white/10 pb-5 mb-5' : 'flex flex-col'}
        >
          <ClassDetailItem item={item} />
        </div>
      ))}
    </div>
  )
}
