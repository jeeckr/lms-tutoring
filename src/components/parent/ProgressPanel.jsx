import { useState } from 'react'
import Icon from '@/components/ui/Icon.jsx'
import PeriodFilter from './PeriodFilter.jsx'
import { months, years } from '@/data/parent.js'

function FilterBlock({ title, className = '' }) {
  const [period, setPeriod] = useState({ year: years[0], month: months[0] })
  return (
    <div className={`flex items-center justify-between ${className}`}>
      <div className="flex items-center space-x-3">
        <Icon icon="solar:clipboard-list-linear" width={24} className="text-gray-100" />
        <span className="text-white">{title}</span>
      </div>
      <PeriodFilter value={period} onChange={setPeriod} />
    </div>
  )
}

// Right column of the parent home page once a child is selected.
export default function ProgressPanel({ child }) {
  return (
    <div className="w-full lg:col-span-3 space-y-5">
      <div className="w-full md:pl-5">
        <div className="flex items-center space-x-5 text-lg">
          <img src="/assets/icons/user-profile.svg" alt="" className="w-8" />
          <div>
            <p className="text-sm text-white">{child.name}</p>
            <p className="text-sm text-zinc-500">{child.grade}</p>
          </div>
        </div>
      </div>
      <div className="p-5 md:p-10">
        <div className="w-full bg-gray-700 rounded-lg p-5 md:p-10">
          <FilterBlock title="Child's Attendance Record" />
        </div>
        <FilterBlock title="Learning Overview" className="p-5" />
      </div>
    </div>
  )
}
