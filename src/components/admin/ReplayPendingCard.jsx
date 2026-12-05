import Button from '@/components/ui/Button.jsx'

// Dashboard alert: a tutor has not uploaded a replay yet.
export default function ReplayPendingCard({ days, group, subject, fullTo }) {
  return (
    <div className="lg:col-span-4">
      <h3 className="text-base font-semibold mb-4">Study Materials</h3>
      <div className="bg-[#2B1116] border border-red-600/30 rounded-xl p-5 flex flex-col gap-5">
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <img src="/assets/icons/replay.svg" alt="" className="size-10" />
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#FF2147]">Replay Upload Pending</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-white text-xs font-bold">
                  !
                </span>
              </div>
              <span className="text-sm text-gray-100">{days}</span>
            </div>
          </div>
          <div className="text-sm mt-3">
            <p className="text-gray-100">{group}</p>
            <p className="text-gray-100">{subject}</p>
          </div>
        </div>
        <Button to={fullTo} className="w-full">
          View Full
        </Button>
      </div>
    </div>
  )
}
