import { useState } from 'react'
import Icon from '@/components/ui/Icon.jsx'
import PeriodFilter from './PeriodFilter.jsx'
import { months, years } from '@/data/parent.js'

const statusClass = {
  Present: 'bg-green-500/20 text-green-400',
  Late: 'bg-yellow-500/20 text-yellow-300',
  Absent: 'bg-red-500/20 text-red-400',
}

function FilterBlock({ title, children }) {
  const [period, setPeriod] = useState({ year: years[years.length - 1], month: months[new Date().getMonth()] })
  return (
    <div className="w-full bg-gray-700 rounded-lg p-5 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <Icon icon="solar:clipboard-list-linear" width={24} className="text-gray-100" />
          <span className="text-white">{title}</span>
        </div>
        <PeriodFilter value={period} onChange={setPeriod} />
      </div>
      {children}
    </div>
  )
}

// Right column of the parent home page once a child is selected.
export default function ProgressPanel({ child }) {
  return (
    <div className="w-full lg:col-span-3 space-y-5">
      <div className="w-full lg:pl-5">
        <div className="flex items-center space-x-5 text-lg">
          <img src={child.avatar} alt="" className="w-12 h-12 rounded-full object-cover object-top" />
          <div>
            <p className="text-sm text-white">{child.name}</p>
            <p className="text-sm text-zinc-500">{child.grade}</p>
          </div>
        </div>
      </div>
      <div className="space-y-6 lg:px-5 pb-10">
        <FilterBlock title="Child's Attendance Record">
          <p className="text-sm text-zinc-300 mt-5">
            Attendance rate: <span className="text-white font-semibold">{child.attendanceRate}%</span>
          </p>
          <ul className="mt-3 divide-y divide-zinc-600">
            {child.attendance.map((row) => (
              <li key={row.date + row.subject} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <div>
                  <p className="text-white">{row.subject} - {row.topic}</p>
                  <p className="text-zinc-400">{row.date}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs ${statusClass[row.status]}`}>{row.status}</span>
              </li>
            ))}
          </ul>
        </FilterBlock>
        <FilterBlock title="Learning Overview">
          <ul className="mt-5 space-y-4">
            {child.subjects.map((s) => (
              <li key={s.name} className="text-sm">
                <div className="flex justify-between text-zinc-300">
                  <span className="text-white">{s.name} <span className="text-zinc-400">with {s.tutor}</span></span>
                  <span>{s.progress}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-zinc-600 overflow-hidden">
                  <div className="h-full rounded-full bg-white" style={{ width: `${s.progress}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </FilterBlock>
      </div>
    </div>
  )
}
