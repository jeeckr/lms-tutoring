import { Link, useLocation } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import BackButton from '@/components/student/BackButton.jsx'
import WeekTimetable from '@/components/student/enrolment/WeekTimetable.jsx'
import { timetableEvents } from '@/data/student.js'

export default function EnrolmentTimetablePage() {
  const { state } = useLocation()
  const classes = state?.classes || timetableEvents.length

  return (
    <StudentShell title="Subject Enrollment" parent="My Profile" current="Subject Enrolment">
      <div className="pt-10">
        <div className="grid grid-cols-12 gap-10 mb-10">
          <div className="col-span-12">
            <div className="flex flex-col lg:flex-row justify-between gap-10">
              <div className="flex items-center gap-10">
                <BackButton to="/student/enrolment/classes" />
                <div>
                  <h6 className="text-[20px] text-gray-75 font-semibold">Review Your Timetable</h6>
                  <span className="text-[#F2F2F2BF]">
                    You can choose multiple tutors &amp; groups as long as the timing doesn’t clash
                  </span>
                </div>
              </div>
              <div className="flex flex-col lg:items-end">
                <div className="text-[#868484] mb-5">
                  <span className="mr-10">Subject: 1</span>
                  <span>Classes: {classes}</span>
                </div>
                <Link
                  to="/student/enrolment/summary"
                  className="block bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full lg:w-[20rem] cursor-pointer"
                >
                  <span className="text-black text-[16px] font-semibold">Continue</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-span-12">
            <WeekTimetable />
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
