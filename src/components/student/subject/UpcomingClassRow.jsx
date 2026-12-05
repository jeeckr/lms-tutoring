import { useState } from 'react'
import SectionTitle from '../SectionTitle.jsx'
import ArrowButton from '../ArrowButton.jsx'
import ClassThumbCard from './ClassThumbCard.jsx'
import { upcomingThumbs } from '@/data/student.js'

const VISIBLE = 5

// "Upcoming Class" row: a window of cards with a coloured status strip, paged with the arrows.
export default function UpcomingClassRow() {
  const [start, setStart] = useState(0)
  const last = Math.max(0, upcomingThumbs.length - VISIBLE)
  const visible = upcomingThumbs.slice(start, start + VISIBLE)
  const move = (step) => setStart((current) => Math.min(last, Math.max(0, current + step)))

  return (
    <div className="pt-10 pb-10">
      <SectionTitle icon="/assets/icons/upcoming-classes.svg">Upcoming Class</SectionTitle>
      <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
        <div className="col-span-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {visible.map((thumb) => (
              <ClassThumbCard
                key={thumb.id}
                item={thumb}
                to="/student/my-subject/upcoming-class"
                footerClass={thumb.footer}
                dateClass="text-black"
              />
            ))}
          </div>
        </div>
        <div className="col-span-12 flex items-center justify-center gap-6">
          <ArrowButton direction="left" onClick={() => move(-1)} disabled={start === 0} />
          <span className="text-[13px] text-gray-200 tabular-nums">
            {start + 1}-{start + visible.length} of {upcomingThumbs.length}
          </span>
          <ArrowButton direction="right" onClick={() => move(1)} disabled={start === last} />
        </div>
      </div>
    </div>
  )
}
