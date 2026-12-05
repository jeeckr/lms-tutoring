import { useState } from 'react'
import { Link } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import BackButton from '@/components/student/BackButton.jsx'
import PromoInput from '@/components/student/enrolment/PromoInput.jsx'
import { proRatedRows, subscriptionRows, subscriptionTotal } from '@/data/student.js'

function SummaryRow({ row, last }) {
  return (
    <div className={`flex items-center border-b ${last ? 'border-white' : 'border-[#1F1F1F]'} pb-5`}>
      <div className="w-[50px]">
        {row.editable && (
          <Link
            to="/student/enrolment/classes"
            aria-label={`Change ${row.label.toLowerCase()}`}
            className="bg-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
          >
            <img src="/assets/icons/pencil.svg" alt="" className="size-3" />
          </Link>
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-[#868484]">{row.label}</span>
        <span className="text-gray-50">{row.value}</span>
      </div>
    </div>
  )
}

function ProRatedBlock({ onRemove }) {
  return (
    <div className="flex items-end border-b border-white pb-5">
      <div className="w-[50px]">
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove pro rated plan"
          className="bg-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
        >
          <img src="/assets/icons/close.svg" alt="" className="size-5" />
        </button>
      </div>
      <div className="flex flex-col gap-2 w-full">
        <span className="text-gray-50">Pro Rated</span>
        {proRatedRows.map((row) => (
          <div key={row.label} className="flex items-center justify-between lg:pr-3">
            <span className="text-[#868484]">{row.label}</span>
            <span className="text-gray-50">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function EnrolmentSummaryPage() {
  const [proRated, setProRated] = useState(true)
  const [voucher, setVoucher] = useState('')
  const [referral, setReferral] = useState('')

  return (
    <StudentShell title="Subject Enrollment" parent="My Profile" current="Subject Enrolment">
      <div className="pt-10 pb-10">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
          <div className="col-span-12">
            <div className="flex items-center gap-10">
              <BackButton to="/student/enrolment/timetable" />
              <h6 className="text-[20px] text-gray-75 font-semibold">Subscription Summary</h6>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="flex flex-col gap-5 bg-gray-990 rounded-[21px] py-5 px-8">
              {subscriptionRows.map((row, index) => (
                <SummaryRow key={row.label} row={row} last={index === subscriptionRows.length - 1 && !proRated} />
              ))}
              {proRated && <ProRatedBlock onRemove={() => setProRated(false)} />}
              <div className="flex items-center justify-between bg-black rounded-[21px] text-gray-75 px-5 py-6 mb-5">
                <span className="text-[24px]">Total Amount</span>
                <span className="text-[24px]">{subscriptionTotal}</span>
              </div>
              <Link
                to="/student/enrolment/payment"
                className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full cursor-pointer"
              >
                <span className="text-black text-[16px] font-semibold">Continue</span>
              </Link>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="flex flex-col items-end gap-8 w-full">
              <PromoInput id="voucher" label="Voucher" placeholder="Add voucher" value={voucher} onChange={setVoucher} onApply={() => setVoucher('')} />
              <PromoInput
                id="referral"
                label="Referral code"
                type="number"
                placeholder="Enter Code"
                value={referral}
                onChange={setReferral}
                onApply={() => setReferral('')}
              />
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
