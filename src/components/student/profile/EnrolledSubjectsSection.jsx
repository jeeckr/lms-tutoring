import { Link } from 'react-router-dom'
import SectionTitle from '../SectionTitle.jsx'
import { activeSubjects, expiredSubjects } from '@/data/student.js'

function DateItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <img src={icon} alt="" className="size-5" />
      <span className="text-gray-275 text-[15px]">{label}</span>
      <span className="text-white text-[15px]">{value}</span>
    </div>
  )
}

function SubjectHeading({ subject, status, statusClass }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-3">
      <div className="flex flex-col">
        <span className="text-white text-[15px] font-bold">{subject.name}</span>
        <span className="text-gray-75 text-[12px]">{subject.level}</span>
      </div>
      <span className={`w-[150px] shrink-0 inline-flex items-center justify-center px-2 py-2 font-medium rounded-full ${statusClass}`}>
        {status}
      </span>
    </div>
  )
}

function ActiveSubject({ subject, last }) {
  return (
    <div className={`flex flex-col pb-5 ${last ? '' : 'border-b border-gray-510'}`}>
      <SubjectHeading subject={subject} status="Active" statusClass="bg-green-900 text-green-100" />
      <div className="flex gap-3 mb-5">
        <span className="text-gray-275">Tutor:</span>
        <span className="text-white">{subject.tutor}</span>
      </div>
      <div className="flex flex-col lg:flex-row gap-5 lg:justify-between lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 mb-2">
            <DateItem icon="/assets/icons/calendar.svg" label="Start Date:" value={subject.startDate} />
            <DateItem icon="/assets/icons/calendar.svg" label="End Date:" value={subject.endDate} />
          </div>
          <DateItem icon="/assets/icons/replay.svg" label="Replay Access:" value={subject.replayAccess} />
        </div>
        <div className="flex flex-col lg:items-end justify-end">
          <span className="text-white text-[15px] mb-3">Progress: {subject.progress}%</span>
          <Link
            to="/student/subject-details"
            className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full lg:w-[195px] cursor-pointer"
          >
            <span className="text-black text-[16px] font-semibold">View More</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

function ExpiredSubject({ subject, last }) {
  return (
    <div className={`flex flex-col gap-5 pb-8 ${last ? '' : 'border-b border-gray-510'}`}>
      <SubjectHeading subject={subject} status="Expired" statusClass="bg-red-900 text-red-100" />
      <DateItem icon="/assets/icons/calendar.svg" label="Expired Date:" value={subject.expiredDate} />
      <Link
        to="/student/enrolment"
        className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full cursor-pointer"
      >
        <span className="text-black text-[16px] font-semibold">Renew Now</span>
      </Link>
    </div>
  )
}

export default function EnrolledSubjectsSection() {
  return (
    <div className="w-full pt-10 pb-10">
      <div className="grid grid-cols-12">
        <div className="col-span-12">
          <SectionTitle icon="/assets/icons/books.svg">Subjects Enrolled</SectionTitle>
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-12 lg:col-span-7">
              <div className="max-h-[90vh] overflow-y-auto bg-gray-975 rounded-[21px]">
                <div className="flex flex-col gap-5 p-6 sm:p-10">
                  {activeSubjects.map((subject, index) => (
                    <ActiveSubject key={subject.id} subject={subject} last={index === activeSubjects.length - 1} />
                  ))}
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <div className="max-h-[90vh] overflow-y-auto border-2 border-red-100 rounded-[21px]">
                <div className="flex flex-col gap-5 p-6 sm:p-10">
                  {expiredSubjects.map((subject, index) => (
                    <ExpiredSubject key={subject.id} subject={subject} last={index === expiredSubjects.length - 1} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
