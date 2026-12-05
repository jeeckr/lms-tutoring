import { Link } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import { subscriptionTypes } from '@/data/student.js'

export default function EnrolmentTypePage() {
  return (
    <StudentShell title="Subject Enrollment" parent="My Profile" current="Subject Enrolment">
      <div className="pt-10 pb-10">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <img src="/assets/icons/books.svg" alt="" className="size-6" />
            <h6 className="text-[20px] text-gray-75 font-semibold">Subject Enrolment</h6>
          </div>
          <span className="text-gray-250 text-[15px]">Choose your subscription type</span>
        </div>
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-4">
            <div className="bg-gray-990 rounded-[21px] p-8">
              {subscriptionTypes.map((type) => (
                <Link
                  key={type.id}
                  to="/student/enrolment/classes"
                  className="bg-gray-700 rounded-[21px] p-5 flex items-center gap-5 shadow-1"
                >
                  <div className="bg-gray-50 rounded-full w-[92px] h-[92px] flex items-center justify-center">
                    <img src={type.icon} alt="" className="size-10 text-black" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white">{type.title}</span>
                    <span className="text-gray-275">{type.subtitle}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
