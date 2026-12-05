import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/react/timegrid'
import classicThemePlugin from '@fullcalendar/react/themes/classic'
import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/classic/theme.css'
import '@fullcalendar/react/themes/classic/palette.css'
import '../subject/calendar.css'
import { timetableEvents } from '@/data/student.js'

const events = timetableEvents.map(({ start, end, color, name, group, subject }) => ({
  start,
  end,
  color,
  display: 'background',
  extendedProps: { name, group, subject },
}))

function TimetableBlock({ event }) {
  const { name, subject, group } = event.extendedProps
  return (
    <div className="h-full w-full flex flex-col items-start justify-start p-8 text-[#0B0B0B]">
      <span className="text-[20px] font-bold">{name}</span>
      <span className="font-bold">{subject}</span>
      <span>{group}</span>
    </div>
  )
}

// Read-only week grid (Mon-Sat) showing the chosen classes as coloured blocks.
export default function WeekTimetable() {
  return (
    <div className="student-calendar">
      <FullCalendar
        plugins={[timeGridPlugin, classicThemePlugin]}
        initialView="timeGridWeek"
        initialDate="2025-09-01"
        headerToolbar={false}
        allDaySlot={false}
        hiddenDays={[0]}
        dayHeaderFormat={{ weekday: 'short' }}
        slotMinTime="04:30:00"
        slotMaxTime="19:00:00"
        slotDuration="00:30:00"
        slotHeaderInterval="00:30:00"
        slotHeaderFormat={{ hour: 'numeric', minute: '2-digit', hour12: true }}
        events={events}
        backgroundEventContent={(info) => <TimetableBlock event={info.event} />}
      />
    </div>
  )
}
