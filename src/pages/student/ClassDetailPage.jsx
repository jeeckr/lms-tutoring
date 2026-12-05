import { useState } from 'react'
import StudentShell from '@/components/student/StudentShell.jsx'
import SectionTitle from '@/components/student/SectionTitle.jsx'
import ClassHero from '@/components/student/subject/ClassHero.jsx'
import StudyMaterialsPanel from '@/components/student/subject/StudyMaterialsPanel.jsx'
import ClassReplayList from '@/components/student/subject/ClassReplayList.jsx'
import { classDetail, classTopics } from '@/data/student.js'

const titles = { replay: 'Replay Class', upcoming: 'Upcoming Class' }

// Shared by the replay-class and upcoming-class screens; `variant` switches the hero state.
export default function ClassDetailPage({ variant = 'replay' }) {
  const [topic, setTopic] = useState('')

  return (
    <StudentShell title="My Subject" parent="Student Log > My Subject" current={titles[variant]}>
      <div className="pt-10 pb-10">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-5">
          <div className="col-span-12 lg:col-span-8 lg:pr-5 lg:border-r border-gray-510">
            <section className="mb-10">
              <SectionTitle icon="/assets/icons/toga.svg">{classDetail.subject}</SectionTitle>
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3 w-full mb-8">
                <label htmlFor="topic-filter" className="text-gray-200 min-w-[150px]">Filter By Topic:</label>
                <div className="w-full">
                  <select
                    id="topic-filter"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="bg-gray-1000 border border-gray-950 text-white rounded-[14px] block w-full px-4 py-3 cursor-pointer"
                  >
                    <option value="">All topics</option>
                    {classTopics.map((item) => (
                      <option key={item.key} value={item.key}>{item.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <ClassHero variant={variant} />
            </section>
            <StudyMaterialsPanel topic={topic} />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <ClassReplayList topic={topic} />
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
