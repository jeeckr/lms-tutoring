import StudentShell from '@/components/student/StudentShell.jsx'
import SectionTitle from '@/components/student/SectionTitle.jsx'
import ClassHero from '@/components/student/subject/ClassHero.jsx'
import StudyMaterialsPanel from '@/components/student/subject/StudyMaterialsPanel.jsx'
import ClassReplayList from '@/components/student/subject/ClassReplayList.jsx'
import { classDetail } from '@/data/student.js'

const titles = { replay: 'Replay Class', upcoming: 'Upcoming Class' }

// Shared by the replay-class and upcoming-class screens; `variant` switches the hero state.
export default function ClassDetailPage({ variant = 'replay' }) {
  return (
    <StudentShell title="My Subject" parent="Student Log > My Subject" current={titles[variant]}>
      <div className="pt-10">
        <div className="grid grid-cols-12 gap-5 lg:pb-5">
          <div className="col-span-12 md:col-span-12 lg:col-span-8 lg:pr-5 lg:border-r border-gray-510">
            <section className="mb-10">
              <SectionTitle icon="/assets/icons/toga.svg">{classDetail.subject}</SectionTitle>
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3 w-full mb-8">
                <label htmlFor="topic-filter" className="text-gray-200 min-w-[150px]">Filter By Topic:</label>
                <div className="w-full">
                  <select
                    id="topic-filter"
                    defaultValue="topic-2"
                    className="bg-gray-1000 border border-gray-950 text-white placeholder:text-gray-500 rounded-[14px] block w-full px-4 py-3"
                  >
                    <option value="">Filter</option>
                    <option value="topic-2">{classDetail.topicFilter}</option>
                  </select>
                </div>
              </div>
              <ClassHero variant={variant} />
            </section>
            <StudyMaterialsPanel />
          </div>
          <div className="col-span-12 md:col-span-12 lg:col-span-4">
            <ClassReplayList />
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
