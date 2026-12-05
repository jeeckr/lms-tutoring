import { logStatusStyles } from '@/data/student.js'
import { downloadPlaceholder } from '../download.js'

// One entry of the "Classes And Notes" list on the dashboard.
export default function ClassNoteRow({ item, last }) {
  const hasNotes = item.notes > 0

  return (
    <div className={`flex flex-col lg:flex-row gap-5 justify-between pb-10 ${last ? '' : 'border-b border-gray-510'}`}>
      <div className="flex gap-6 min-w-0">
        <div className="w-[100px] shrink-0 self-start bg-gray-925 p-5 rounded-[21px] text-white text-center">
          <span className="block text-[13px]">{item.day}</span>
          <div className="border border-white my-3" />
          <span className="block text-[13px]">{item.time}</span>
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <h6 className="font-bold text-white">{item.subject}: {item.topic}</h6>
          <span className="text-white max-w-lg">{item.description}</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3">
            <span className="text-gray-275">Status :</span>
            <span
              className={`w-[150px] inline-flex items-center justify-center px-2 py-2 font-medium rounded-full ${logStatusStyles[item.status]}`}
            >
              {item.status}
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-end gap-3 lg:w-[240px] shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-white text-[15px]">
            {hasNotes ? `${item.notes} Notes (${item.keys} answer ${item.keys === 1 ? 'key' : 'keys'})` : 'No notes yet'}
          </span>
          <img src="/assets/icons/folder.svg" alt="" className="size-5" />
        </div>
        <button
          type="button"
          disabled={!hasNotes}
          onClick={() => downloadPlaceholder(`${item.topic.replace(/\W+/g, '_')}_Notes`, `${item.subject}: ${item.topic}`)}
          className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-5 py-3 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-gray-50"
        >
          <span className="text-black text-[16px] font-semibold">Download Note</span>
        </button>
      </div>
    </div>
  )
}
