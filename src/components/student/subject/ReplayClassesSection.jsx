import { useState } from 'react'
import ClassThumbCard from './ClassThumbCard.jsx'
import { replayClasses } from '@/data/student.js'

const subjectOptions = [...new Set(replayClasses.map((item) => item.subject))]

// "Replay Classes": subject filter + search above a grid of replay cards.
export default function ReplayClassesSection() {
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('')
  const term = query.trim().toLowerCase()
  const visible = replayClasses.filter(
    (item) =>
      (!subject || item.subject === subject) &&
      `${item.subject} ${item.topic} ${item.level} ${item.tutor} ${item.date}`.toLowerCase().includes(term),
  )

  return (
    <div className="pt-10 pb-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6">
        <div className="flex items-center gap-3">
          <img src="/assets/icons/slideshow.svg" alt="" className="size-6" />
          <h6 className="text-[20px] text-gray-75 font-semibold">Replay Classes</h6>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center gap-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3">
            <label htmlFor="replay-subject" className="text-gray-200">Filter By Subject:</label>
            <div className="w-full lg:w-[260px]">
              <select
                id="replay-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="bg-gray-1000 border border-gray-950 text-white rounded-[14px] block w-full px-4 py-3 cursor-pointer"
              >
                <option value="">All subjects</option>
                {subjectOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center w-full lg:w-[320px] bg-white border border-gray-280 rounded-full px-2 py-2">
            <div className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full bg-black text-white mr-3">
              <img src="/assets/icons/search.svg" alt="" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-gray-700 placeholder:text-[#A6A1A1] focus:outline-hidden"
              placeholder="Search"
              aria-label="Search replay classes"
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visible.map((item) => (
          <ClassThumbCard key={item.id} item={item} to="/student/my-subject/replay-class" />
        ))}
      </div>
      {visible.length === 0 && <p className="text-gray-200">No replay classes found.</p>}
    </div>
  )
}
