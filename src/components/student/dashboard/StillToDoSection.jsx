import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../SectionTitle.jsx'
import TabBar, { roundedTopTabClass } from '../TabBar.jsx'
import { todoQuizzes } from '@/data/student.js'

const tabs = [
  { key: 'quizzes', label: 'Quizzes' },
  { key: 'feedback', label: 'Feedback' },
]

function TodoQuiz({ quiz, bordered }) {
  return (
    <div className={`flex gap-5 p-8 ${bordered ? 'border border-gray-510 rounded-[21px]' : ''}`}>
      <img src="/assets/icons/quiz.svg" alt="" className="size-14" />
      <div className="flex flex-col mt-2">
        <div className="w-full flex items-center gap-2 py-2">
          <img src="/assets/icons/clock.svg" alt="" className="size-4" />
          <span className="text-gray-75 text-[12px]">{quiz.date}</span>
        </div>
        <span className="text-white mb-5">{quiz.title}</span>
        <Link
          to="/student/quiz"
          className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-[195px] cursor-pointer"
        >
          <span className="text-black text-[16px] font-semibold">Start Quiz</span>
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
      <TabBar
        items={tabs}
        value={tab}
        onChange={setTab}
        className="flex rounded-t-[21px]"
        buttonClass={roundedTopTabClass}
        labelClass="text-[15px]"
      />
      <div className="h-[60vh] lg:h-[90vh] overflow-y-auto mb-5">
        {tab === 'quizzes' && (
          <div className="flex flex-col bg-gray-975 rounded-b-[21px] py-10 px-5">
            {todoQuizzes.map((quiz, index) => (
              <TodoQuiz key={quiz.id} quiz={quiz} bordered={index % 2 === 0} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
