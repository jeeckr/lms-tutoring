import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../SectionTitle.jsx'
import ArrowButton from '../ArrowButton.jsx'
import { upcomingClasses } from '@/data/student.js'

function DateBadge({ date }) {
  return (
    <div className="absolute w-full flex items-center gap-2 rounded-b-[13px] bg-gray-800 bottom-0 py-2 px-2">
      <img src="/assets/icons/clock.svg" alt="" className="size-4 shrink-0" />
      <span className="text-white text-[10px] truncate">{date}</span>
    </div>
  )
}

function MiniClass({ item }) {
  return (
    <Link
      to="/student/my-subject/upcoming-class"
      title={`${item.subject}: ${item.topic}`}
      className="relative h-[170px] min-w-0 flex-1 rounded-[13px] bg-gray-900 hover:ring-2 hover:ring-white/60 transition"
    >
      <img src={item.image} alt={`${item.subject} class with ${item.tutor}`} className="h-full w-full rounded-[13px] object-cover" />
      <span className="absolute top-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-black/70 px-2 py-0.5 text-[10px] text-white">
        {item.subject}
      </span>
      <DateBadge date={item.date} />
    </Link>
  )
}

function FeaturedClass({ item }) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 border border-white rounded-[21px] p-5 h-full">
      <div className="relative h-[170px] w-full sm:w-[140px] shrink-0 rounded-[13px]">
        <img src={item.image} alt={`${item.subject} class with ${item.tutor}`} className="h-full w-full rounded-[13px] object-cover" />
        <DateBadge date={item.date} />
      </div>
      <div className="min-w-0 flex-1 flex flex-col justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-white uppercase font-bebas">{item.subject}</span>
          <span className="text-white text-xl uppercase font-bebas line-clamp-3 wrap-break-word">{item.topic}</span>
          <span className="text-gray-200 text-[13px] mt-1">{item.tutor}</span>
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

// Featured next class plus two previews; the arrows rotate the list.
export default function UpcomingClassesSection() {
  const [start, setStart] = useState(0)
  const total = upcomingClasses.length
  const at = (offset) => upcomingClasses[(start + offset) % total]
  const move = (step) => setStart((current) => (current + step + total) % total)

  return (
    <section className="mb-10">
      <SectionTitle icon="/assets/icons/upcoming-classes.svg">Upcoming Classes</SectionTitle>
      <div className="grid grid-cols-12 gap-y-8 lg:gap-x-8">
        <div className="col-span-12 lg:col-span-6">
          <FeaturedClass key={at(0).id} item={at(0)} />
        </div>
        <div className="col-span-12 lg:col-span-6">
          <div className="flex items-center justify-between gap-3 h-full">
            <ArrowButton direction="left" onClick={() => move(-1)} />
            <MiniClass key={at(1).id} item={at(1)} />
            <MiniClass key={at(2).id} item={at(2)} />
            <ArrowButton direction="right" onClick={() => move(1)} />
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-[12px] text-gray-400 lg:text-left">
        Class {start + 1} of {total}
      </p>
    </section>
  )
}
