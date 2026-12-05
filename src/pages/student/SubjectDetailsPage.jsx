import StudentShell from '@/components/student/StudentShell.jsx'
import BackButton from '@/components/student/BackButton.jsx'
import StarRating from '@/components/student/StarRating.jsx'
import { paymentHistory, reviews, subjectRating, timetableCard } from '@/data/student.js'

export default function SubjectDetailsPage() {
  return (
    <StudentShell title="Subject Enrollment" parent="My Profile" current="Subject Enrolment">
      <div className="pt-10 pb-10">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
          <div className="col-span-12">
            <div className="flex items-start gap-10">
              <BackButton to="/student/profile" />
              <div>
                <h6 className="text-[20px] text-gray-75 font-semibold">Timetable Details</h6>
                <span className="text-[#F2F2F2BF]">Overview subject for a year</span>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pr-20 lg:border-r border-gray-510">
            <div className="bg-orange-100 rounded-[21px] px-7 py-4 flex flex-col justify-between mb-10">
              <div className="text-primary font-bold flex flex-col mb-3">
                <span>{timetableCard.tutor}</span>
                <span>{timetableCard.subject}</span>
              </div>
              <span className="text-primary">{timetableCard.group}</span>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <h6 className="text-[15px] text-gray-75 font-semibold">Payment History</h6>
              </div>
              <div className="overflow-x-auto border border-[#424242] rounded-[12px]">
                <table className="min-w-full border border-[#424242] rounded-[12px] overflow-hidden text-sm text-left">
                  <thead className="bg-gray-800 text-gray-200">
                    <tr>
                      {['No', 'Month', 'Subject', 'Amount', 'Status'].map((heading) => (
                        <th key={heading} className="px-3 py-4 border border-[#424242]">{heading}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-gray-900 divide-y divide-gray-800 text-gray-50">
                    {paymentHistory.map((row) => (
                      <tr key={row.no} className="odd:bg-[#141414] even:bg-[#171717]">
                        <td className="px-3 py-4 border border-gray-700">{row.no}</td>
                        <td className="px-3 py-4 border border-gray-700">{row.month}</td>
                        <td className="px-3 py-4 border border-gray-700">{row.subject}</td>
                        <td className="px-3 py-4 border border-gray-700 whitespace-nowrap">{row.amount}</td>
                        <td className={`px-3 py-4 border border-gray-700 ${row.status === 'Paid' ? 'text-green-100' : 'text-yellow-200'}`}>{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <h6 className="text-[15px] text-gray-75 font-semibold">Subject Rating</h6>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-gray-200">Rate</span>
                  <span className="text-gray-50">{subjectRating.rate}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-200">Star</span>
                  <StarRating value={subjectRating.stars} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-200">Total Review</span>
                  <span className="text-gray-50">{subjectRating.totalReviews}</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 pb-5 mb-6 border-b border-white/10">
                <h6 className="text-[15px] text-gray-75 font-semibold">Review</h6>
              </div>
              <div className="space-y-5 max-h-[60vh] lg:max-h-[80vh] overflow-y-auto pr-2">
                {reviews.map((review) => (
                  <div key={review.id} className="flex flex-col pb-5 border-b border-white/10">
                    <span className="text-[13px] text-gray-50">{review.name}</span>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[13px] text-[#494949]">{review.role}</span>
                      <StarRating value={review.stars} size="size-5" />
                    </div>
                    <span className="text-gray-50">{review.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
