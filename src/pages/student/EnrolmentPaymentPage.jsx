import { useNavigate } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import BackButton from '@/components/student/BackButton.jsx'
import { formatMoney, paymentLines, paymentTotal } from '@/data/student.js'

export default function EnrolmentPaymentPage() {
  const navigate = useNavigate()

  return (
    <StudentShell title="Subject Enrollment" parent="My Profile" current="Subject Enrolment">
      <div className="pt-10 pb-10">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
          <div className="col-span-12">
            <div className="flex items-center gap-10">
              <BackButton to="/student/enrolment/summary" />
              <h6 className="text-[20px] text-gray-75 font-semibold">Payment Summary</h6>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="flex flex-col gap-5 bg-gray-990 rounded-[21px] py-10 px-8">
              {paymentLines.map((line, index) => (
                <div
                  key={line.label}
                  className={`flex items-center justify-between border-b pb-5 ${
                    index === paymentLines.length - 1 ? 'border-white' : 'border-[#1F1F1F]'
                  }`}
                >
                  <span className="text-[#868484]">{line.label}</span>
                  <span className={line.amount < 0 ? 'text-green-100' : 'text-gray-50'}>{formatMoney(line.amount)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between bg-black rounded-[21px] text-gray-75 px-5 py-6 mb-5">
                <span className="text-[24px]">Amount To Pay</span>
                <span className="text-[24px]">{paymentTotal}</span>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="flex flex-col items-center gap-8 w-full">
              <div className="flex flex-col gap-5 w-full lg:w-[80%]">
                <h6 className="text-[20px] text-gray-75 font-semibold">Payment Options</h6>
                <button type="button" onClick={() => navigate('/student/profile')} className="text-left cursor-pointer">
                  <img src="/assets/images/fpx.svg" alt="Pay with FPX online banking" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
