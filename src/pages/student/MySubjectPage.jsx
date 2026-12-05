import StudentShell from '@/components/student/StudentShell.jsx'
import SectionTitle from '@/components/student/SectionTitle.jsx'
import LiveClassCard from '@/components/student/subject/LiveClassCard.jsx'
import ClassCalendarPanel from '@/components/student/subject/ClassCalendarPanel.jsx'
import UpcomingClassRow from '@/components/student/subject/UpcomingClassRow.jsx'
import ReplayClassesSection from '@/components/student/subject/ReplayClassesSection.jsx'
import QuickStudySection from '@/components/student/subject/QuickStudySection.jsx'

export default function MySubjectPage() {
  return (
    <StudentShell title="My Subject" parent="Student Log" current="My Subject">
      <div className="pt-10 pb-10">
        <SectionTitle icon="/assets/icons/toga.svg">My Subjects</SectionTitle>
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
          <LiveClassCard />
          <ClassCalendarPanel />
        </div>
      </div>
      <UpcomingClassRow />
      <ReplayClassesSection />
      <QuickStudySection />
    </StudentShell>
  )
}
