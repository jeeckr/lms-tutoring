import { useState } from 'react'
import { Link } from 'react-router-dom'
import TabBar, { roundedTopTabClass } from '../TabBar.jsx'
import { classDetail, classQuizzes, studyNotes } from '@/data/student.js'

const tabs = [
  { key: 'notes', label: 'Study Notes And Reference Materials' },
  { key: 'quizzes', label: 'Quizzes' },
]

const filterSelectClass =
  'bg-gray-1000 border border-gray-950 text-white placeholder:text-gray-500 rounded-[14px] block w-full px-4 py-3'

const rowClass = (index, extra = '') =>
  `flex items-center justify-between gap-5 ${extra} ${index % 2 === 0 ? 'border border-gray-510 rounded-[21px]' : ''}`

function NoteRow({ note, index }) {
  return (
    <div className={rowClass(index, 'py-8 px-12')}>
      <div className="flex flex-col gap-2">
        <span className="text-white">{note.file}</span>
        <div className="w-full flex items-center gap-2">
          <img src="/assets/icons/clock.svg" alt="" className="size-4" />
          <span className="text-gray-200 text-[12px]">{note.meta}</span>
        </div>
      </div>
      <button type="button" className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-5 py-3 w-[195px] cursor-pointer">
        <span className="text-black text-[16px] font-semibold">Download</span>
      </button>
    </div>
  )
}

function QuizRow({ quiz, index }) {
  const action = quiz.submitted
    ? { to: '/student/quiz/result', label: 'View Feedback' }
    : { to: '/student/quiz', label: 'Start Quiz' }

  return (
    <div className={rowClass(index, 'py-6 px-10')}>
      <div>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[#9D9D9D] font-bold">{quiz.set}</span>
          <span className={quiz.submitted ? 'text-green-100' : 'text-red-100'}>
            {quiz.submitted ? 'Status: Submit' : 'Status: Not Submitted'}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <img src="/assets/icons/quiz.svg" alt="" className="size-14" />
          <div className="flex flex-col gap-2">
            <span className="text-white">{quiz.title}</span>
            <div className="w-full flex items-center gap-2">
              <img src="/assets/icons/clock.svg" alt="" className="size-4" />
              <span className="text-gray-200 text-[12px]">{quiz.info}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-10">
        {quiz.score && <span className="text-white">{quiz.score}</span>}
        <Link
          to={action.to}
          className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-[195px] cursor-pointer"
        >
          <span className="text-black text-[16px] font-semibold">{action.label}</span>
        </Link>
      </div>
    </div>
  )
}

// Notes / quizzes tabs under the class hero.
export default function StudyMaterialsPanel() {
  const [tab, setTab] = useState('notes')

  return (
    <section>
      <div className="flex items-center justify-between gap-3 lg:pr-3 mb-6">
        <div className="flex items-center gap-3">
          <img src="/assets/icons/toga.svg" alt="" className="size-6" />
          <h6 className="text-[20px] text-gray-75 font-semibold">Study Notes and Reference Materials</h6>
        </div>
        <span className="text-[15px] text-gray-400">Total: {classDetail.notesTotal}</span>
      </div>
      <TabBar items={tabs} value={tab} onChange={setTab} className="flex rounded-t-[21px]" buttonClass={roundedTopTabClass} labelClass="text-[15px]" />

      {tab === 'notes' && (
        <div className="bg-gray-975 rounded-b-[21px] pt-10">
          <div className="flex flex-col lg:flex-row justify-center gap-5 lg:gap-10 bg-[#434343] py-5 px-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3">
              <label htmlFor="notes-filter" className="text-gray-200">Filter By:</label>
              <div className="w-full lg:w-[300px]">
                <select id="notes-filter" defaultValue="subject" className={filterSelectClass}>
                  <option value="">Filter</option>
                  <option value="subject">Subject</option>
                </select>
              </div>
            </div>
            <button type="button" className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-5 py-3 w-full lg:w-[230px] cursor-pointer">
              <span className="text-black text-[16px] font-semibold">Download All Notes</span>
            </button>
          </div>
          <div className="h-[90vh] overflow-y-auto mb-5 lg:mb-0">
            <div className="flex flex-col py-10 px-5">
              {studyNotes.map((note, index) => (
                <NoteRow key={note.id} note={note} index={index} />
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'quizzes' && (
        <div className="bg-gray-975 rounded-b-[21px] pt-10">
          <div className="flex flex-col lg:flex-row justify-center gap-5 lg:gap-10 bg-[#434343] py-5 px-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-3 w-full">
              <label htmlFor="quiz-filter" className="text-gray-200">Filter By:</label>
              <div className="w-full lg:w-[500px]">
                <select id="quiz-filter" defaultValue="all" className={filterSelectClass}>
                  <option value="">Filter</option>
                  <option value="all">All</option>
                </select>
              </div>
            </div>
          </div>
          <div className="h-[90vh] overflow-y-auto mb-5 lg:mb-0">
            <div className="flex flex-col py-10 px-5">
              {classQuizzes.map((quiz, index) => (
                <QuizRow key={quiz.id} quiz={quiz} index={index} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
