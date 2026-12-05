import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import SectionHeading from '@/components/tutor/SectionHeading.jsx'
import ClassCalendarCard from '@/components/tutor/ClassCalendarCard.jsx'
import ClassDetailsList from '@/components/tutor/ClassDetailsList.jsx'
import EmptyClasses from '@/components/tutor/EmptyClasses.jsx'
import { SelectField } from '@/components/tutor/fields.jsx'
import ManageClassPanel from '@/components/tutor/ManageClassPanel.jsx'
import { PerformanceOverview, SubscriptionOverview } from '@/components/tutor/OverviewCards.jsx'
import { classEvents, parseDateKey, subjectOptions, toDateKey } from '@/data/tutor.js'

// Today when it has classes, otherwise the next upcoming day, otherwise the latest one.
function defaultDateKey(events) {
  const today = toDateKey(new Date())
  if (events.some((event) => event.dateKey === today)) return today
  const next = events.find((event) => event.dateKey > today)
  return (next ?? events[events.length - 1])?.dateKey ?? today
}

export default function DashboardPage() {
  const [subject, setSubject] = useState('')
  const [pickedKey, setPickedKey] = useState(null)
  const events = useMemo(() => classEvents.filter((event) => event.subject === subject), [subject])
  const selectedKey = pickedKey ?? defaultDateKey(events)
  const dayEvents = events.filter((event) => event.dateKey === selectedKey)

  return (
    <TutorLayout>
      <div className="divide-y divide-zinc-700 pb-10">
        <div className="py-10">
          <SectionHeading icon="/assets/icons/books.svg" title="My Subject" />
          <div className={`flex flex-col lg:flex-row lg:items-center gap-5 ${subject ? 'mb-10' : 'mb-5'}`}>
            <div className="flex flex-col lg:flex-row lg:items-center gap-3">
              <span className="text-gray-200 w-[120px] shrink-0">Subject Name:</span>
              <div className="w-full lg:w-[250px]">
                <SelectField
                  value={subject}
                  onChange={(value) => {
                    setSubject(value)
                    setPickedKey(null)
                  }}
                  options={subjectOptions}
                  placeholder="Select Subject"
                />
              </div>
            </div>
            <Link
              to="/tutor/schedule-class"
              className="block bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 cursor-pointer w-full lg:w-[300px]"
            >
              <span className="text-black text-[16px] font-semibold">Schedule New Class</span>
            </Link>
          </div>

          {subject ? (
            <>
              <SectionHeading icon="/assets/icons/slideshow.svg" title="My Class" className="mb-6" />
              <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
                <div className="col-span-12 lg:col-span-7">
                  <ClassCalendarCard events={events} selectedKey={selectedKey} onSelect={setPickedKey} />
                </div>
                <div className="col-span-12 lg:col-span-5">
                  <ClassDetailsList events={dayEvents} date={parseDateKey(selectedKey)} />
                </div>
              </div>
            </>
          ) : (
            <EmptyClasses />
          )}
        </div>

        {subject && (
          <div className="w-full pt-10 space-y-10">
            <ManageClassPanel />
            <section className="w-full py-10">
              <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
                <PerformanceOverview />
                <SubscriptionOverview />
              </div>
            </section>
          </div>
        )}
      </div>
    </TutorLayout>
  )
}
