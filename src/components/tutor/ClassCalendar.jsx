import { useEffect, useRef } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/react/daygrid'
import classicTheme from '@fullcalendar/react/themes/classic'
import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/classic/theme.css'
import '@fullcalendar/react/themes/classic/palette.css'
import { calendarDayStatus, classStatuses } from '@/data/tutor.js'

const statusColor = Object.fromEntries(classStatuses.map((status) => [status.key, status.color]))
const noClassColor = '#444444'

// Dark, borderless palette: only the coloured day numbers are visible.
const themeVars = [
  '[--fc-classic-background:transparent]',
  '[--fc-classic-border:transparent]',
  '[--fc-classic-today:transparent]',
  '[--fc-classic-foreground:#ffffff]',
  '[--fc-classic-muted-foreground:#ffffff]',
  '[--fc-classic-faint:transparent]',
  '[&_*]:[scrollbar-width:none]',
  '[&_*::-webkit-scrollbar]:hidden',
].join(' ')

function DayNumber({ info }) {
  const key = calendarDayStatus[info.date.getDate()]
  return (
    <span
      className={`w-[35px] h-[35px] flex items-center justify-center rounded-full ${info.isToday ? 'bg-black' : ''}`}
      style={{ color: key ? statusColor[key] : noClassColor }}
    >
      {info.dayNumberText}
    </span>
  )
}

// Month grid where every day number is coloured by the class status of that day.
export default function ClassCalendar({ year, month }) {
  const calendarRef = useRef(null)

  useEffect(() => {
    calendarRef.current?.getApi().gotoDate(new Date(year, month, 1))
  }, [year, month])

  return (
    <div className={`h-[13rem] overflow-hidden ${themeVars}`}>
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, classicTheme]}
        initialView="dayGridMonth"
        initialDate={new Date(year, month, 1)}
        height="100%"
        headerToolbar={false}
        editable={false}
        showNonCurrentDates={false}
        dayCellTopClass="justify-center"
        dayCellTopContent={(info) => <DayNumber info={info} />}
      />
    </div>
  )
}
