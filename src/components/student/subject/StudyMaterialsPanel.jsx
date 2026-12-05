import { useState } from 'react'
import { Link } from 'react-router-dom'
import TabBar from '../TabBar.jsx'
import { downloadPlaceholder } from '../download.js'
import { classDetail, classQuizzes, noteTypeOptions, studyNotes } from '@/data/student.js'

const tabs = [
  { key: 'notes', label: 'Study Notes And Reference Materials' },
  { key: 'quizzes', label: 'Quizzes' },
]

const filterSelectClass =
  'bg-gray-1000 border border-gray-950 text-white rounded-[14px] block w-full px-4 py-3 cursor-pointer'

const buttonClass = 'bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 cursor-pointer'

function NoteRow({ note }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 py-6 px-6 sm:px-10 border border-gray-510 rounded-[21px]">
      <div className="flex min-w-0 flex-col gap-2">
        <span className="text-white break-all">{note.file}</span>
        <div className="flex items-center gap-2">
          <img src="/assets/icons/clock.svg" alt="" className="size-4 shrink-0" />
          <span className="text-gray-200 text-[12px]">{note.meta}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => downloadPlaceholder(note.file, note.meta)}
        className={`${buttonClass} w-full sm:w-[195px] shrink-0`}
      >
        <span className="text-black text-[16px] font-semibold">Download</span>
      </button>
    </div>
  )
}

function QuizRow({ quiz }) {
  const action = quiz.submitted
    ? { to: `/student/quiz/result?id=${quiz.quizId}`, label: 'View Feedback' }
    : { to: `/student/quiz?id=${quiz.quizId}`, label: 'Start Quiz' }

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 py-6 px-6 sm:px-10 border border-gray-510 rounded-[21px]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="text-[#9D9D9D] font-bold">{quiz.set}</span>
          <span className={quiz.submitted ? 'text-green-100' : 'text-red-100'}>
            {quiz.submitted ? 'Status: Submitted' : 'Status: Not Submitted'}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <img src="/assets/icons/quiz.svg" alt="" className="size-14 shrink-0" />
          <div className="flex min-w-0 flex-col gap-2">
            <span className="text-white line-clamp-2 wrap-break-word" title={quiz.title}>{quiz.title}</span>
            <div className="flex items-center gap-2">
              <img src="/assets/icons/clock.svg" alt="" className="size-4" />
              <span className="text-gray-200 text-[12px]">{quiz.info}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-6 lg:gap-10">
        {quiz.score && <span className="text-white whitespace-nowrap">{quiz.score}</span>}
        <Link to={action.to} className={`${buttonClass} w-full lg:w-[195px] shrink-0`}>
          <span className="text-black text-[16px] font-semibold">{action.label}</span>
        </Link>
      </div>
    </div>
  )
}

// Notes / quizzes tabs under the class hero. `topic` is the page-level topic filter.
export default function StudyMaterialsPanel({ topic }) {
  const [tab, setTab] = useState('notes')
  const [fileType, setFileType] = useState('')
  const [quizFilter, setQuizFilter] = useState('')

  const notes = studyNotes.filter((note) => (!topic || note.topic === topic) && (!fileType || note.type === fileType))
  const quizzes = classQuizzes.filter(
    (quiz) =>
      (!topic || quiz.topic === topic) &&
      (!quizFilter || (quizFilter === 'submitted' ? quiz.submitted : !quiz.submitted)),
  )

  return (
    <section>
      <div className="flex items-center justify-between gap-3 lg:pr-3 mb-6">
        <div className="flex items-center gap-3">
          <img src="/assets/icons/toga.svg" alt="" className="size-6" />
          <h6 className="text-[20px] text-gray-75 font-semibold">Study Notes and Reference Materials</h6>
        </div>
        <span className="text-[15px] text-gray-400 whitespace-nowrap">Total: {tab === 'notes' ? notes.length : quizzes.length}</span>
      </div>
      <TabBar items={tabs} value={tab} onChange={setTab} labelClass="text-[13px] sm:text-[15px]" />

      <div className="mt-5 bg-gray-975 rounded-[21px] overflow-hidden">
        {tab === 'notes' ? (
          <>
            <div className="flex flex-col lg:flex-row justify-center gap-5 lg:gap-10 bg-[#434343] py-5 px-6 lg:px-10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3">
                <label htmlFor="notes-filter" className="text-gray-200">Filter By:</label>
                <div className="w-full lg:w-[300px]">
                  <select id="notes-filter" value={fileType} onChange={(e) => setFileType(e.target.value)} className={filterSelectClass}>
                    <option value="">All file types</option>
                    {noteTypeOptions.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="button"
                disabled={notes.length === 0}
                onClick={() => downloadPlaceholder('All_Notes', `${classDetail.subject}: ${notes.length} files`)}
                className={`${buttonClass} w-full lg:w-[230px] disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                <span className="text-black text-[16px] font-semibold">Download All Notes</span>
              </button>
            </div>
            <div className="max-h-[90vh] overflow-y-auto">
              <div className="flex flex-col gap-4 p-5 sm:py-8">
                {notes.map((note) => (
                  <NoteRow key={note.id} note={note} />
                ))}
                {notes.length === 0 && <p className="text-gray-200 text-center py-6">No notes match these filters.</p>}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-3 bg-[#434343] py-5 px-6 lg:px-10">
              <label htmlFor="quiz-filter" className="text-gray-200">Filter By:</label>
              <div className="w-full lg:w-[500px]">
                <select id="quiz-filter" value={quizFilter} onChange={(e) => setQuizFilter(e.target.value)} className={filterSelectClass}>
                  <option value="">All quizzes</option>
                  <option value="submitted">Submitted</option>
                  <option value="pending">Not submitted</option>
                </select>
              </div>
            </div>
            <div className="max-h-[90vh] overflow-y-auto">
              <div className="flex flex-col gap-4 p-5 sm:py-8">
                {quizzes.map((quiz) => (
                  <QuizRow key={quiz.id} quiz={quiz} />
                ))}
                {quizzes.length === 0 && <p className="text-gray-200 text-center py-6">No quizzes match these filters.</p>}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
