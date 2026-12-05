// Bordered card: round icon, labelled name and a dark info strip (class / student summary).
export default function SummaryCard({ icon, label, name, strip, info, className = 'col-span-3 lg:col-span-2' }) {
  return (
    <div className={className}>
      <div className="border border-gray-700 rounded-[21px] p-5 flex flex-col lg:flex-row items-center gap-5 shadow-1">
        <div className="bg-gray-50 rounded-full w-[109px] h-[109px] flex items-center justify-center">
          <img src={icon} alt="" className="w-10 text-black" />
        </div>
        <div className="flex flex-col justify-between h-full">
          <div className="flex flex-col mb-5">
            <span className="text-gray-275">{label}</span>
            <span className="text-white">{name}</span>
          </div>
          <div className="flex items-center py-2 px-6 bg-[#181818] rounded-[13px]">
            <span className="font-bebas">{strip}</span>
            <div className="text-[#8A8A8A] px-8">{info}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
