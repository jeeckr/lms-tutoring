import { useState } from 'react'
import SectionTitle from '../SectionTitle.jsx'
import TabBar from '../TabBar.jsx'
import ClassNoteRow from './ClassNoteRow.jsx'
import SubjectProgressPanel from './SubjectProgressPanel.jsx'
import { classLog } from '@/data/student.js'

const tabs = [
  { key: 'classes', label: 'Classes And Notes' },
  { key: 'subjects', label: 'My Subjects' },
  { key: 'subscription', label: 'Subscription Info' },
]

export default function StudentLogSection() {
  const [tab, setTab] = useState('classes')

  return (
    <div className="w-full pt-10">
      <div className="grid grid-cols-12">
        <div className="col-span-12">
          <SectionTitle icon="/assets/icons/toga.svg" className="mb-6 pt-5">Student Log</SectionTitle>
          <div className="grid grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-12 lg:col-span-8 lg:pr-5">
              <TabBar
                items={tabs}
                value={tab}
                onChange={setTab}
                className="flex rounded-[21px] bg-black w-full py-4"
                buttonClass={() => 'w-full text-center cursor-pointer'}
                labelClass="text-white"
              />
            </div>
            <div className="col-span-12 lg:col-span-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3">
                <label htmlFor="log-filter" className="text-gray-200">Filter By:</label>
                <select
                  id="log-filter"
                  defaultValue="topic"
                  className="bg-gray-1000 border border-gray-950 text-gray-500 rounded-[14px] block w-full lg:w-[300px] p-4"
                >
                  <option value="">Filter</option>
                  <option value="topic">Topic</option>
                </select>
              </div>
            </div>
          </div>

          {tab === 'classes' && (
            <div className="flex flex-col gap-10 mt-10">
              {classLog.map((item, index) => (
                <ClassNoteRow key={item.id} item={item} last={index === classLog.length - 1} />
              ))}
            </div>
          )}
          {tab === 'subjects' && <SubjectProgressPanel />}
        </div>
      </div>
    </div>
  )
}
