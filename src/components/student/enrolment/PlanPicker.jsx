// Radio grid for the subscription length. Disabled plans are greyed out.
export default function PlanPicker({ options, value, onChange }) {
  return (
    <div className="grid grid-cols-12 gap-3 lg:gap-8">
      {options.map((option) => (
        <div key={option.value} className="col-span-6 lg:col-span-4">
          <label
            className={`flex items-center gap-3 rounded-[15px] py-3 px-6 ${
              option.disabled
                ? 'bg-[#777777] text-[#606060] cursor-not-allowed opacity-60'
                : 'bg-gray-925 text-white cursor-pointer'
            }`}
          >
            <input
              type="radio"
              name="month"
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled}
              onChange={() => onChange(option.value)}
              className="hidden peer"
            />
            <span
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                option.disabled
                  ? 'border-[#606060]'
                  : 'border-gray-300 peer-checked:border-white peer-checked:bg-white'
              }`}
            >
              <span className={`w-3 h-3 rounded-full ${option.disabled ? 'bg-transparent' : 'bg-black'}`} />
            </span>
            <span className="text-base">{option.label}</span>
          </label>
        </div>
      ))}
    </div>
  )
}
