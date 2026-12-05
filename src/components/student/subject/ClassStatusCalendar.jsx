import { useEffect, useRef, useState } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/react/daygrid'
import classicThemePlugin from '@fullcalendar/react/themes/classic'
import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/classic/theme.css'
import '@fullcalendar/react/themes/classic/palette.css'
import './calendar.css'
import { calendarDayColors, months } from '@/data/student.js'

const pad = (value) => String(value).padStart(2, '0')
const toKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

const selectClass =
  'appearance-none pr-10 bg-gray-1000 border border-gray-950 text-gray-75 placeholder:text-gray-500 rounded-[14px] w-full px-4 py-3'

function PickerSelect({ id, label, value, onChange, children }) {
  return (
    <div className="w-full flex items-center gap-5">
      <label htmlFor={id} className="block text-[15px] font-medium text-gray-200">{label}</label>
      <div className="relative w-full">
        <select id={id} value={value} onChange={onChange} className={selectClass}>
          {children}
        </select>
        <div className="pointer-events-none absolute right-5 top-1/2 transform -translate-y-1/2 text-white">
          <img src="/assets/icons/angle-down.svg" alt="" />
        </div>
      </div>
    </div>
  )
}

function DayNumber({ info }) {
  const color = calendarDayColors[toKey(info.date)]
  const todayClass = info.isToday ? 'bg-black rounded-full' : ''
  return (
    <span
      className={`flex items-center justify-center w-[35px] h-[35px] text-[13px] ${todayClass}`}
      style={{ color: color ?? (info.isToday ? '#ffffff' : '#444444') }}
    >
      {info.dayNumberText}
    </span>
  )
}

// Month grid whose day numbers are coloured by class status, driven by year / month selects.
export default function ClassStatusCalendar() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const calendarRef = useRef(null)
  const years = Array.from({ length: 11 }, (_, i) => today.getFullYear() - 5 + i)

  useEffect(() => {
    calendarRef.current?.getApi().gotoDate(new Date(year, month, 1))
  }, [year, month])

  return (
    <div>
      <div className="flex justify-between gap-10 mb-5">
        <PickerSelect id="year-select" label="Year:" value={year} onChange={(e) => setYear(Number(e.target.value))}>
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </PickerSelect>
        <PickerSelect id="month-select" label="Month:" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
          {months.map((name, index) => (
            <option key={name} value={index}>{name}</option>
          ))}
        </PickerSelect>
      </div>
      <div className="student-calendar student-calendar--month">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, classicThemePlugin]}
          initialView="dayGridMonth"
          headerToolbar={false}
          editable={false}
          showNonCurrentDates={false}
          aspectRatio={1.6}
          dayHeaderClass="text-[12px]"
          dayCellTopClass="justify-center"
          dayCellTopContent={(info) => <DayNumber info={info} />}
        />
      </div>
    </div>
  )
}
