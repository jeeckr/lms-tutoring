import { useState } from 'react'
import StudentShell from '@/components/student/StudentShell.jsx'
import BackButton from '@/components/student/BackButton.jsx'
import EnrolmentIntro from '@/components/student/enrolment/EnrolmentIntro.jsx'
import PlanPicker from '@/components/student/enrolment/PlanPicker.jsx'
import ClassGroupCard from '@/components/student/enrolment/ClassGroupCard.jsx'
import PaymentDetailsPanel from '@/components/student/enrolment/PaymentDetailsPanel.jsx'
import { classCountOptions, classGroups, formatMoney, planOptions, subjectFilterOptions } from '@/data/student.js'

const priceOf = (group) => parseFloat(group.price.replace('RM', ''))
const limitOf = (classCount) => (classCount ? parseInt(classCount, 10) : Infinity)
const selectClass =
  'bg-gray-1000 border border-gray-950 text-gray-75 rounded-[14px] px-4 py-3 cursor-pointer'

export default function EnrolmentClassesPage() {
  const [classCount, setClassCount] = useState('')
  const [plan, setPlan] = useState('3')
  const [subject, setSubject] = useState('')
  const [selectedIds, setSelectedIds] = useState([])

  const selected = classGroups.filter((group) => selectedIds.includes(group.id))
  const total = formatMoney(selected.reduce((sum, group) => sum + priceOf(group), 0))
  const visibleGroups = classGroups.filter((group) => !subject || group.subject === subject)
  const toggle = (id) =>
    setSelectedIds((current) => {
      if (current.includes(id)) return current.filter((x) => x !== id)
      return current.length >= limitOf(classCount) ? current : [...current, id]
    })
  const suggest = () =>
    setSelectedIds(
      classGroups
        .filter((group) => !group.disabled && group.status === 'Available')
        .slice(0, limitOf(classCount))
        .map((group) => group.id),
    )

  return (
    <StudentShell title="Subject Enrollment" parent="My Profile" current="Subject Enrolment">
      <div className="pt-10 pb-10">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
          <div className="col-span-12">
            <div className="flex items-center gap-10">
              <BackButton to="/student/enrolment" />
              <h6 className="text-[20px] text-gray-75 font-semibold">Normal Class</h6>
            </div>
          </div>
          <EnrolmentIntro />
        </div>
      </div>

      <div className="pt-10 pb-10">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 pr-5 border-r border-[#1F1F1F]">
            <section className="flex flex-col gap-5 mb-8">
              <div className="flex gap-3">
                <span className="text-gray-100 font-semibold">Select Total Subjects</span>
                <span className="text-gray-250">How many live classes do you want weekly?</span>
              </div>
              <select
                value={classCount}
                onChange={(e) => setClassCount(e.target.value)}
                aria-label="Total subjects"
                className={`${selectClass} w-full lg:w-[50%]`}
              >
                <option value="">No limit</option>
                {classCountOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </section>

            <section className="flex flex-col gap-5 border-b border-[#1F1F1F] pb-10 mb-10">
              <div className="flex gap-3">
                <span className="text-gray-100 font-semibold">Choose Your Plan</span>
                <span className="text-gray-250">How long do you want to subscribe?</span>
              </div>
              <PlanPicker options={planOptions} value={plan} onChange={setPlan} />
            </section>

            <section className="flex flex-col gap-5 mb-5">
              <div className="flex flex-col lg:flex-row gap-3">
                <span className="text-gray-100 font-semibold">Choose Subjects &amp; Tutors</span>
                <span className="text-gray-250">You can choose multiple tutors &amp; groups as long as the timing doesn’t clash</span>
              </div>
              <div className="flex flex-col lg:flex-row items-center justify-between gap-5 mb-5">
                <div className="flex flex-col lg:flex-row lg:items-center gap-3 w-full">
                  <label htmlFor="subject-filter" className="text-gray-200 w-[100px]">Filter By:</label>
                  <div className="w-full lg:w-[400px]">
                    <select
                      id="subject-filter"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className={`${selectClass} block w-full lg:w-[250px]`}
                    >
                      <option value="">All subjects</option>
                      {subjectFilterOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={suggest}
                  className="relative p-[2px] w-full lg:w-auto cursor-pointer bg-linear-to-r from-[#B9048D] to-[#FE9D01] rounded-full flex items-center justify-center"
                >
                  <span className="bg-black hover:bg-linear-to-r from-[#B9048D] to-[#FE9D01] text-white hover:text-black rounded-full text-sm px-5 py-3 w-full lg:w-[230px] cursor-pointer text-[16px] font-semibold block text-center">
                    Use AI Suggestion
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-12 gap-6">
                {visibleGroups.map((group) => (
                  <ClassGroupCard key={group.id} group={group} selected={selectedIds.includes(group.id)} onToggle={toggle} />
                ))}
              </div>
            </section>
          </div>
          <PaymentDetailsPanel
            groups={selected}
            total={total}
            onRemove={toggle}
            continueState={{ groups: selected }}
          />
        </div>
      </div>
    </StudentShell>
  )
}
