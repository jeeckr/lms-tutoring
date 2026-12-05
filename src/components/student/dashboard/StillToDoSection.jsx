import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../SectionTitle.jsx'
import TabBar from '../TabBar.jsx'
import { feedbackItems, todoQuizzes } from '@/data/student.js'

const tabs = [
  { key: 'quizzes', label: 'Quizzes' },
  { key: 'feedback', label: 'Feedback' },
]

const actionClass =
  'bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full sm:w-[195px] cursor-pointer'

function TodoQuiz({ quiz }) {
  return (
    <div className="flex gap-5 p-5 sm:p-8 border border-gray-510 rounded-[21px]">
      <img src="/assets/icons/quiz.svg" alt="" className="size-14 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-gray-200 text-[12px] uppercase tracking-wide">{quiz.subject} · {quiz.questions} questions</span>
        <div className="w-full flex items-center gap-2 py-2">
          <img src="/assets/icons/clock.svg" alt="" className="size-4" />
          <span className="text-gray-75 text-[12px]">{quiz.date}</span>
        </div>
        <span className="text-white mb-5 line-clamp-2 wrap-break-word" title={quiz.title}>{quiz.title}</span>
        <Link to={`/student/quiz?id=${quiz.id}`} className={actionClass}>
          <span className="text-black text-[16px] font-semibold">Start Quiz</span>
        </Link>
      </div>
    </div>
  )
}

function FeedbackCard({ item }) {
  return (
    <div className="flex gap-5 p-5 sm:p-8 border border-gray-510 rounded-[21px]">
      <img src="/assets/icons/file.svg" alt="" className="size-14 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-3 py-2">
          <span className="text-gray-75 text-[12px]">{item.tutor} · {item.date}</span>
          <span className="text-white text-[15px] font-semibold">{item.score}</span>
        </div>
        <span className="text-white line-clamp-2 wrap-break-word" title={item.title}>{item.title}</span>
        <p className="text-gray-200 text-[15px] italic mt-2 mb-5">&ldquo;{item.text}&rdquo;</p>
        <Link to={`/student/quiz/result?id=${item.quizId}`} className={actionClass}>
          <span className="text-black text-[16px] font-semibold">View Feedback</span>
        </Link>
      </div>
    </div>
  )
}

export default function StillToDoSection() {
  const [tab, setTab] = useState('quizzes')

  return (
    <section>
      <SectionTitle icon="/assets/icons/file.svg">Still To Do</SectionTitle>
      <TabBar items={tabs} value={tab} onChange={setTab} />
      <div className="mt-5 max-h-[80vh] overflow-y-auto">
        <div className="flex flex-col gap-4 bg-gray-975 rounded-[21px] p-5">
          {tab === 'quizzes'
            ? todoQuizzes.map((quiz) => <TodoQuiz key={quiz.id} quiz={quiz} />)
            : feedbackItems.map((item) => <FeedbackCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  )
}
