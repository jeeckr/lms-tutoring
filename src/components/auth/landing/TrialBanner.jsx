import Icon from '@/components/ui/Icon.jsx'

export default function TrialBanner() {
  return (
    <div className="w-full bg-gradient-to-r from-black via-white to-black px-4 py-10 md:py-14">
      <div className="w-full max-w-screen-xl mx-auto">
        <div className="flex justify-center items-center space-x-3 text-zinc-500">
          <Icon icon="solar:calendar-mark-bold" width={56} className="text-zinc-500" />
          <h2 className="md:text-xl">Start your 7-day free trial</h2>
        </div>
      </div>
    </div>
  )
}
