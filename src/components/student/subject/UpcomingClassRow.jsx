import { useState } from 'react'
import SectionTitle from '../SectionTitle.jsx'
import ArrowButton from '../ArrowButton.jsx'
import ClassThumbCard from './ClassThumbCard.jsx'
import { upcomingThumbs } from '@/data/student.js'

const VISIBLE = 5

// "Upcoming Class" row: five cards with a coloured status strip, paged with the arrows.
export default function UpcomingClassRow() {
  const [start, setStart] = useState(0)
  const total = upcomingThumbs.length
  const visible = Array.from({ length: VISIBLE }, (_, i) => upcomingThumbs[(start + i) % total])
  const move = (step) => setStart((current) => (current + step + total) % total)

  return (
    <div className="pt-10">
      <SectionTitle icon="/assets/icons/upcoming-classes.svg">Upcoming Class</SectionTitle>
      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-12">
          <div className="flex flex-col lg:flex-row gap-5">
            {visible.map((thumb) => (
              <ClassThumbCard
                key={thumb.id}
                item={thumb}
                to="/student/my-subject/upcoming-class"
                footerClass={`${thumb.footer} px-4 py-3`}
                dateClass="text-black"
              />
            ))}
          </div>
        </div>
        <div className="col-span-12 flex items-center justify-center gap-10">
          <ArrowButton direction="left" onClick={() => move(-1)} />
          <ArrowButton direction="right" onClick={() => move(1)} />
        </div>
      </div>
    </div>
  )
}
