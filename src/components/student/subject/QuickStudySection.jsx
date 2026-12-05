import SectionTitle from '../SectionTitle.jsx'
import ClassThumbCard from './ClassThumbCard.jsx'
import { quickStudy } from '@/data/student.js'

export default function QuickStudySection() {
  return (
    <div className="pt-10 pb-10">
      <SectionTitle icon="/assets/icons/slideshow.svg">Quick Study</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
        {quickStudy.map((item) => (
          <ClassThumbCard key={item.id} item={item} to="/student/my-subject/replay-class" />
        ))}
      </div>
    </div>
  )
}
