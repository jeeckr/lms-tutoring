import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/react/timegrid'
import classicThemePlugin from '@fullcalendar/react/themes/classic'
import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/classic/theme.css'
import '@fullcalendar/react/themes/classic/palette.css'
import '../subject/calendar.css'
import { timetableWeekStart, toTimetableEvent } from '@/data/student.js'

function TimetableBlock({ event }) {
  const { name, subject, group } = event.extendedProps
  return (
    <div className="h-full w-full overflow-hidden flex flex-col items-start justify-start p-3 text-[#0B0B0B]">
      <span className="text-[16px] font-bold leading-tight">{name}</span>
      <span className="font-bold text-[13px]">{subject}</span>
      <span className="text-[13px]">{group}</span>
    </div>
  )
}

// Read-only week grid (Mon-Sat) showing the chosen groups as coloured blocks.
export default function WeekTimetable({ groups }) {
  const events = groups.map((group) => {
    const { start, end, color, name, group: groupName, subject } = toTimetableEvent(group)
    return { start, end, color, display: 'background', extendedProps: { name, group: groupName, subject } }
  })

  return (
    <div className="student-calendar overflow-x-auto">
      <div className="min-w-[640px]">
        <FullCalendar
          plugins={[timeGridPlugin, classicThemePlugin]}
          initialView="timeGridWeek"
          initialDate={timetableWeekStart}
          headerToolbar={false}
          allDaySlot={false}
          hiddenDays={[0]}
          dayHeaderFormat={{ weekday: 'short' }}
          slotMinTime="14:00:00"
          slotMaxTime="23:00:00"
          height="auto"
          slotDuration="00:30:00"
          slotHeaderInterval="01:00:00"
          slotHeaderFormat={{ hour: 'numeric', minute: '2-digit', hour12: true }}
          events={events}
          backgroundEventContent={(info) => <TimetableBlock event={info.event} />}
        />
      </div>
    </div>
  )
}
