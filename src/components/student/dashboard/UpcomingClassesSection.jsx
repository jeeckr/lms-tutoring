import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../SectionTitle.jsx'
import ArrowButton from '../ArrowButton.jsx'
import { SAMPLE_IMAGE, upcomingClasses } from '@/data/student.js'

function DateBadge({ date }) {
  return (
    <div className="absolute w-full flex items-center gap-3 rounded-b-[13px] bg-gray-800 bottom-0 py-2 px-2">
      <img src="/assets/icons/clock.svg" alt="" className="size-4" />
      <span className="text-white text-[10px]">{date}</span>
    </div>
  )
}

function FeaturedClass({ item }) {
  return (
    <div className="grid grid-cols-12 gap-8 border border-white rounded-[21px] p-5">
      <div className="col-span-5">
        <div className="relative h-auto lg:h-[170px] w-[250px] lg:w-[140px] rounded-[13px]">
          <img src={SAMPLE_IMAGE} alt={`${item.subject} class`} className="h-full w-full rounded-[13px] object-cover" />
          <DateBadge date={item.date} />
        </div>
      </div>
      <div className="col-span-7 flex flex-col justify-between">
        <div className="flex flex-col">
          <span className="text-white uppercase font-bebas">{item.subject}</span>
          <span className="text-white text-xl uppercase font-bebas">{item.topic}</span>
        </div>
        <Link
          to="/student/my-subject"
          className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 cursor-pointer"
        >
          <span className="text-black text-[16px] font-semibold">Join Now</span>
        </Link>
      </div>
    </div>
  )
}

export default function UpcomingClassesSection() {
  const [start, setStart] = useState(0)
  const total = upcomingClasses.length
  const at = (offset) => upcomingClasses[(start + offset) % total]
  const move = (step) => setStart((current) => (current + step + total) % total)

  return (
    <section className="mb-10">
      <SectionTitle icon="/assets/icons/upcoming-classes.svg">Upcoming Classes</SectionTitle>
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-12 lg:col-span-6">
          <FeaturedClass item={at(0)} />
        </div>
        <div className="col-span-12 md:col-span-12 lg:col-span-6">
          <div className="flex items-center justify-between gap-3 h-full">
            <ArrowButton direction="left" onClick={() => move(-1)} />
            {[1, 2].map((offset) => (
              <div key={at(offset).id} className="relative h-auto lg:h-[170px] w-[250px] lg:w-[150px] rounded-[13px]">
                <img src={SAMPLE_IMAGE} alt={`${at(offset).subject} class`} className="h-full w-full rounded-[13px] object-cover" />
                <DateBadge date={at(offset).date} />
              </div>
            ))}
            <ArrowButton direction="right" onClick={() => move(1)} />
          </div>
        </div>
      </div>
    </section>
  )
}
