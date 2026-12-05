import { useState } from 'react'
import { Link } from 'react-router-dom'
import { subjectProgress } from '@/data/student.js'

// "My Subjects" tab of the student log: course progress and average quiz score per subject.
export default function SubjectProgressPanel() {
  const [subject, setSubject] = useState(subjectProgress[0].subject)
  const { level, topicsCovered, percent, averageScore } = subjectProgress.find((item) => item.subject === subject)

  return (
    <div className="my-10">
      <div className="bg-gray-975 rounded-[21px] p-6 lg:p-10 grid grid-cols-12 gap-y-8">
        <div className="col-span-12 lg:col-span-4 lg:pr-10">
          <div className="text-white mb-3">{level}</div>
          <div className="flex flex-col gap-3">
            <label htmlFor="progress-subject" className="text-gray-200">Filter By Subject:</label>
            <select
              id="progress-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="bg-gray-1000 border border-gray-950 text-white rounded-[14px] w-full px-4 py-3 cursor-pointer"
            >
              {subjectProgress.map((item) => (
                <option key={item.subject} value={item.subject}>{item.subject}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:border-x border-gray-510 lg:px-10">
          <div className="flex items-center gap-2 mb-5">
            <span className="text-gray-275 text-[15px]">Topics Covered:</span>
            <span className="text-white text-[15px]">{topicsCovered}</span>
          </div>
          <div className="text-gray-275 text-[15px] mb-2">Progress:</div>
          <div className="w-full border border-[#523E06] rounded-full h-5">
            <div
              className="bg-[#523E06] h-full min-w-[3rem] rounded-full flex items-center justify-end px-3 transition-[width] duration-300"
              style={{ width: `${percent}%` }}
            >
              <span className="text-white text-[12px]">{percent}%</span>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:ps-10">
          <div className="flex flex-col items-center">
            <span className="text-gray-275 text-[15px]">Avg Quiz Score:</span>
            <span className="text-white text-[56px] leading-tight">{averageScore}</span>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-10">
        <Link
          to="/student/my-subject"
          className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full sm:w-[60%] lg:w-[40%] cursor-pointer"
        >
          <span className="text-black text-[16px] font-semibold">Continue Learning</span>
        </Link>
      </div>
    </div>
  )
}
