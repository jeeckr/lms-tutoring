import { Link } from 'react-router-dom'
import SectionTitle from '../SectionTitle.jsx'
import { PERSON_IMAGE, newSubjects } from '@/data/student.js'

function SubjectCard({ subject }) {
  return (
    <Link to="/student/enrolment" className="w-full bg-gray-900 rounded-[21px]">
      <div className="relative">
        <div className="w-full h-48 rounded-lg overflow-hidden">
          <img src={PERSON_IMAGE} alt={`${subject.name} tutor`} className="w-full object-cover" />
          <div className="w-full absolute bottom-0 left-0 flex flex-col justify-end py-4 px-8">
            <h2 className="text-lg uppercase font-semibold font-bebas">{subject.name}</h2>
            <p className="text-xs">{subject.level}</p>
          </div>
        </div>
      </div>
      <div className="w-full">
        <div className="p-3 pb-7">
          <p className="text-white">{subject.tutor}</p>
          <div className="flex items-center space-x-2">
            <img src="/assets/icons/calendar.svg" alt="" className="size-4" />
            <span className="text-sm">{subject.info}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1 bg-[#202020] rounded-b-[21px] p-3">
          <h1 className="text-lg">{subject.price}</h1>
          <span className="text-zinc-500">{subject.unit}</span>
        </div>
      </div>
    </Link>
  )
}

export default function NewSubjectsSection() {
  return (
    <div className="w-full pt-10">
      <SectionTitle icon="/assets/icons/books.svg">Subscribe To New Subjects</SectionTitle>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 pt-5 pb-20">
        {newSubjects.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} />
        ))}
        <div className="w-full flex flex-col justify-center items-center space-y-3">
          <Link to="/student/enrolment" aria-label="View more subjects" className="w-12 h-12 flex justify-center items-center bg-white rounded-full">
            <img src="/assets/icons/angle-right.svg" alt="" className="size-3" />
          </Link>
          <span className="text-sm">View More</span>
        </div>
      </div>
    </div>
  )
}
