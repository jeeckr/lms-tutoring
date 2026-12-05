import { useState } from 'react'
import { Link } from 'react-router-dom'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import SectionHeading from '@/components/tutor/SectionHeading.jsx'
import ClassCalendarCard from '@/components/tutor/ClassCalendarCard.jsx'
import ClassDetailsList from '@/components/tutor/ClassDetailsList.jsx'
import EmptyClasses from '@/components/tutor/EmptyClasses.jsx'
import ManageClassPanel from '@/components/tutor/ManageClassPanel.jsx'
import { PerformanceOverview, SubscriptionOverview } from '@/components/tutor/OverviewCards.jsx'
import { subjectOptions } from '@/data/tutor.js'

export default function DashboardPage() {
  const [subject, setSubject] = useState('')

  return (
    <TutorLayout>
      <div className="space-y-10 divide-y divide-zinc-700">
        <div className="pt-10">
          <SectionHeading icon="/assets/icons/books.svg" title="My Subject" />
          <div className={`flex flex-col lg:flex-row lg:items-center gap-5 ${subject ? 'mb-10' : 'mb-5'}`}>
            <div className="flex flex-col lg:flex-row lg:items-center gap-3">
              <label htmlFor="subject" className="text-gray-200 w-[120px]">Subject Name:</label>
              <div className="w-full lg:w-[300px]">
                <select
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="bg-gray-1000 border border-gray-950 text-white placeholder:text-gray-500 rounded-[14px] block w-full lg:w-[250px] px-4 py-3"
                >
                  <option value="">Select Subject</option>
                  {subjectOptions.map((name) => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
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
              <div className="grid grid-cols-12 gap-10">
                <div className="col-span-12 lg:col-span-7">
                  <ClassCalendarCard />
                </div>
                <div className="col-span-12 lg:col-span-5">
                  <ClassDetailsList />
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
              <div className="grid grid-cols-12 gap-10">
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
