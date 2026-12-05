import { logStatusStyles } from '@/data/student.js'

// One entry of the "Classes And Notes" list on the dashboard.
export default function ClassNoteRow({ item, last }) {
  return (
    <div className={`flex flex-col lg:flex-row gap-5 justify-between pb-10 ${last ? '' : 'border-b border-gray-510'}`}>
      <div className="flex gap-6">
        <div className="w-[100px] h-full bg-gray-925 p-5 rounded-[21px] text-white text-center">
          <span>{item.day}</span>
          <div className="border border-white my-3" />
          <span>{item.time}</span>
        </div>
        <div className="flex flex-col gap-2">
          <h6 className="font-bold text-white">{item.subject}</h6>
          <span className="text-white max-w-lg">{item.description}</span>
          <div className="flex items-center gap-5 mt-3">
            <span className="text-gray-275">Status :</span>
            <span
              className={`w-[150px] inline-flex items-center justify-center px-2 py-2 font-medium rounded-full ${logStatusStyles[item.status]}`}
            >
              {item.status}
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-end gap-3">
        <div className="flex items-center gap-2">
          <span className="text-white text-[15px]">3 Notes ( 2 answer keys)</span>
          <img src="/assets/icons/folder.svg" alt="" className="size-5" />
        </div>
        <button type="button" className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-5 py-3 cursor-pointer">
          <span className="text-black text-[16px] font-semibold">Download Note</span>
        </button>
      </div>
    </div>
  )
}
