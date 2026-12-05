import { classStatuses } from '@/data/tutor.js'

export default function ClassStatusLegend() {
  return (
    <div className="rounded-[21px] border border-black w-auto">
      <div className="px-5 py-3 rounded-t-[21px] bg-black">
        <span className="text-white text-[15px]">Class Status</span>
      </div>
      <div className="grid grid-cols-12 p-5 gap-5">
        {classStatuses.map((status) => (
          <div key={status.key} className="col-span-6">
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
