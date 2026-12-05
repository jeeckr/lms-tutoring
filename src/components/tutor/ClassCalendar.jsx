import { useEffect, useRef } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/react/daygrid'
import classicTheme from '@fullcalendar/react/themes/classic'
import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/classic/theme.css'
import '@fullcalendar/react/themes/classic/palette.css'
import { classStatuses, toDateKey } from '@/data/tutor.js'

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

// Live beats upcoming, then completed, then cancelled when a day holds several classes.
const statusPriority = ['live', 'upcoming', 'completed', 'cancelled']

function dayStatuses(events) {
  const map = {}
  events.forEach((event) => {
    const current = map[event.dateKey]
    if (!current || statusPriority.indexOf(event.status) < statusPriority.indexOf(current)) map[event.dateKey] = event.status
  })
  return map
}

function DayNumber({ info, status, selected, onSelect }) {
  const base = 'size-[35px] flex items-center justify-center rounded-full transition'
  const state = `${info.isToday ? 'bg-black' : ''} ${selected ? 'ring-2 ring-white' : ''}`
  const style = { color: status ? statusColor[status] : noClassColor }
  if (!status) {
    return <span className={`${base} ${state}`} style={style}>{info.dayNumberText}</span>
  }
  return (
    <button
      type="button"
      onClick={() => onSelect(toDateKey(info.date))}
      aria-label={`${info.dayNumberText}, ${status} class`}
      className={`${base} ${state} cursor-pointer hover:bg-white/10`}
      style={style}
    >
      {info.dayNumberText}
    </button>
  )
}

// Month grid where every day number is coloured by the class status of that day.
export default function ClassCalendar({ year, month, events, selectedKey, onSelect }) {
  const calendarRef = useRef(null)
  const statuses = dayStatuses(events)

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
        dayCellTopContent={(info) => {
          const key = toDateKey(info.date)
          return <DayNumber info={info} status={statuses[key]} selected={key === selectedKey} onSelect={onSelect} />
        }}
      />
    </div>
  )
}
