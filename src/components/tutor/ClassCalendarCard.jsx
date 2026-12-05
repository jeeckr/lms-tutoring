import { useState } from 'react'
import ClassCalendar from './ClassCalendar.jsx'
import ClassStatusLegend from './ClassStatusLegend.jsx'
import { monthOptions } from '@/data/tutor.js'

const selectClass =
  'appearance-none pr-10 bg-gray-1000 border border-gray-950 text-gray-75 placeholder:text-gray-500 rounded-[14px] w-full px-4 py-3'
const labelClass = 'block mb-2 text-[15px] font-medium text-gray-200 mb-1'

function FilterSelect({ label, value, onChange, children }) {
  return (
    <label className="w-full flex items-center gap-5">
      <span className={`${labelClass} shrink-0 w-14 sm:w-auto`}>{label}</span>
      <div className="relative w-full">
        <select value={value} onChange={(e) => onChange(Number(e.target.value))} className={selectClass}>
          {children}
        </select>
        <div className="pointer-events-none absolute right-5 top-1/2 transform -translate-y-1/2 text-white">
          <img src="/assets/icons/angle-down.svg" alt="" />
        </div>
      </div>
    </label>
  )
}

// "Class Calendar" panel: status legend on the left, year / month filters + calendar on the right.
export default function ClassCalendarCard({ events, selectedKey, onSelect }) {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const years = Array.from({ length: 11 }, (_, index) => today.getFullYear() - 5 + index)

  return (
    <div className="grid grid-cols-12 gap-5 bg-gray-800 rounded-[21px] p-6 h-full">
      <div className="col-span-12 lg:col-span-5">
        <div className="flex items-center gap-3 mb-6">
          <img src="/assets/icons/calendar.svg" alt="" className="size-6" />
          <h6 className="text-[20px] text-gray-100 font-semibold">Class Calendar</h6>
        </div>
        <ClassStatusLegend />
      </div>
      <div className="col-span-12 lg:col-span-7">
        <div className="flex flex-col sm:flex-row sm:justify-between gap-3 sm:gap-6 lg:gap-10 mb-5">
          <FilterSelect label="Year:" value={year} onChange={setYear}>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </FilterSelect>
          <FilterSelect label="Month:" value={month} onChange={setMonth}>
            {monthOptions.map((name, index) => (
              <option key={name} value={index}>{name}</option>
            ))}
          </FilterSelect>
        </div>
        <ClassCalendar year={year} month={month} events={events} selectedKey={selectedKey} onSelect={onSelect} />
      </div>
    </div>
  )
}
