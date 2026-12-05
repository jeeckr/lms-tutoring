import Icon from '@/components/ui/Icon.jsx'
import { SAMPLE_IMAGE } from '@/data/student.js'

const statusStyles = {
  Available: 'bg-green-900 text-green-100',
  'Join Waitlist': 'bg-red-900 text-red-100',
}

// Tutor group card with capacity, schedule, price and a select checkbox.
export default function ClassGroupCard({ group, selected, onToggle }) {
  const footer = group.disabled ? 'bg-gray-800 text-white' : 'bg-white text-black'

  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="bg-gray-900 rounded-[21px] text-white flex flex-col h-full">
        <div className="relative w-full h-[500px] lg:h-[250px] overflow-hidden rounded-t-[13px]">
          <img src={SAMPLE_IMAGE} alt={`${group.name} with ${group.tutor}`} className="w-full h-full object-cover object-top" />
          <div className="absolute bottom-0 p-2 w-full">
            <div className="flex items-center justify-between">
              <span className="text-gray-75 text-[34px] font-bebas">{group.name}</span>
              <div className="flex flex-col items-end text-[12px]">
                <span>Students</span>
                <span>{group.students}</span>
              </div>
            </div>
            <span
              className={`w-full inline-flex items-center justify-center px-2 py-2 font-medium rounded-full ${statusStyles[group.status]}`}
            >
              {group.status}
            </span>
          </div>
        </div>
        <div className="px-3 pt-4 pb-5 flex-1">
          <span className="block text-[15px] text-gray-50">{group.tutor}</span>
          <div className="flex items-center gap-2 text-sm text-gray-50 mt-1">
            <img src="/assets/icons/calendar.svg" alt="" className="size-4" />
            <span className="text-gray-50">{group.slot}</span>
          </div>
        </div>
        <div className={`w-full flex items-center justify-between rounded-b-[21px] py-4 px-3 ${footer}`}>
          <span className="text-lg sm:text-xl font-semibold">{group.price}</span>
          <label className={`relative flex items-center ${group.disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
            <input
              type="checkbox"
              checked={selected}
              disabled={group.disabled}
              onChange={() => onToggle(group.id)}
              aria-label={`Select ${group.name}`}
              className="peer hidden"
            />
            <span className="w-6 h-6 flex items-center justify-center rounded-md border border-white bg-black peer-checked:bg-white peer-checked:border-gray-400 transition">
              {selected && <Icon icon="majesticons:check" width={16} className="text-black" />}
            </span>
          </label>
        </div>
      </div>
    </div>
  )
}
