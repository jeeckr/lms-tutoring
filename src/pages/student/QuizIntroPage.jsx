import { Link, useSearchParams } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import SectionTitle from '@/components/student/SectionTitle.jsx'
import QuizSummaryCard from '@/components/student/quiz/QuizSummaryCard.jsx'
import { getQuiz } from '@/data/student.js'

export default function QuizIntroPage() {
  const [params] = useSearchParams()
  const quiz = getQuiz(params.get('id'))

  return (
    <StudentShell title="Quiz" parent="Student Log > My Subject" current="Quiz">
      <div className="pt-10 pb-10">
        <SectionTitle icon="/assets/icons/quiz.svg">{quiz.subject}</SectionTitle>
        <QuizSummaryCard quiz={quiz}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="inline-flex items-center bg-black px-4 py-2 font-medium text-gray-400 text-[15px] rounded-[9px]">
              Feedback will be shown after submission
            </div>
            <Link
              to={`/student/quiz/attempt?id=${quiz.id}`}
              className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full lg:w-[185px] cursor-pointer"
            >
              <span className="text-black text-[16px] font-semibold">Start Quiz</span>
            </Link>
          </div>
        </QuizSummaryCard>
      </div>
    </StudentShell>
  )
}
