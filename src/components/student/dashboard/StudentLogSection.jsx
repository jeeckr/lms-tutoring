import { useState } from 'react'
import SectionTitle from '../SectionTitle.jsx'
import TabBar from '../TabBar.jsx'
import ClassNoteRow from './ClassNoteRow.jsx'
import SubjectProgressPanel from './SubjectProgressPanel.jsx'
import SubscriptionInfoPanel from './SubscriptionInfoPanel.jsx'
import { classLog, logTopicOptions } from '@/data/student.js'

const tabs = [
  { key: 'classes', label: 'Classes And Notes' },
  { key: 'subjects', label: 'My Subjects' },
  { key: 'subscription', label: 'Subscription Info' },
]

export default function StudentLogSection() {
  const [tab, setTab] = useState('classes')
  const [topic, setTopic] = useState('')
  const rows = classLog.filter((item) => !topic || item.topic === topic)

  return (
    <div className="w-full pt-10 pb-10">
      <SectionTitle icon="/assets/icons/toga.svg" className="mb-6 pt-5">Student Log</SectionTitle>
      <div className="grid grid-cols-12 gap-6 lg:gap-10">
        <div className="col-span-12 lg:col-span-8 lg:pr-5">
          <TabBar items={tabs} value={tab} onChange={setTab} labelClass="text-[13px] sm:text-[15px]" />
        </div>
        {tab === 'classes' && (
          <div className="col-span-12 lg:col-span-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3">
              <label htmlFor="log-filter" className="text-gray-200">Filter By:</label>
              <select
                id="log-filter"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="bg-gray-1000 border border-gray-950 text-gray-75 rounded-[14px] block w-full lg:w-[300px] p-4 cursor-pointer"
              >
                <option value="">All topics</option>
                {logTopicOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {tab === 'classes' && (
        <div className="flex flex-col gap-10 mt-10">
          {rows.map((item, index) => (
            <ClassNoteRow key={item.id} item={item} last={index === rows.length - 1} />
          ))}
          {rows.length === 0 && <p className="text-gray-200">No classes match this topic.</p>}
        </div>
      )}
      {tab === 'subjects' && <SubjectProgressPanel />}
      {tab === 'subscription' && <SubscriptionInfoPanel />}
    </div>
  )
}
