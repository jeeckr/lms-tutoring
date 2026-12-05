// "Subscription Info" key/value table next to the "Subjects Covered" list.
export default function SubscriptionOverview({ info, subjects, infoTitle = 'Subscription Info', coveredTitle = 'Subjects Covered', coveredUnit = 'Subjects' }) {
  return (
    <div className="grid grid-cols-12 gap-5">
      <div className="col-span-12 lg:col-span-8">
        <div className="space-y-5 h-full">
          <div>
            <h6 className="text-gray-100 font-[600]">{infoTitle}</h6>
          </div>
          <div className="rounded-[16px] border border-[#424242] overflow-hidden">
            <div className="grid grid-cols-12 text-sm">
              {info.map(([label, value], i) => {
                const border = i === info.length - 1 ? '' : 'border-b border-[#3a3a3a]'
                return (
                  <div key={label} className="contents">
                    <div
                      className={`col-span-5 ${i === 0 ? 'bg-[#222222]/80' : 'bg-[#222222]'} text-gray-300 px-5 py-4 ${border}`}
                    >
                      {label}
                    </div>
                    <div className={`col-span-7 px-5 py-4 break-words ${border}`}>{value}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-4">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h6 className="text-gray-100 font-[600]">{coveredTitle}</h6>
            <span className="text-[#8a8a8a] text-sm">{subjects.length} {coveredUnit}</span>
          </div>
          <div className="rounded-[16px] bg-[#1A1A1A] border border-[#2A2A2A] p-5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
            <ul className="space-y-4 text-gray-100 text-sm">
              {subjects.map((subject) => (
                <li key={subject}>{subject}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
