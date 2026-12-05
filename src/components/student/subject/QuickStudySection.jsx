import SectionTitle from '../SectionTitle.jsx'
import ClassThumbCard from './ClassThumbCard.jsx'
import { quickStudy } from '@/data/student.js'

export default function QuickStudySection() {
  return (
    <div className="pt-10">
      <div className="grid grid-cols-12">
        <div className="col-span-12">
          <SectionTitle icon="/assets/icons/slideshow.svg">Quick Study</SectionTitle>
          <div className="grid grid-cols-12 gap-5">
            {quickStudy.map((item) => (
              <ClassThumbCard key={item.id} item={item} className="col-span-6 lg:col-span-2" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
