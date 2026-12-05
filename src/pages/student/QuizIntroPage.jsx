import { Link } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import SectionTitle from '@/components/student/SectionTitle.jsx'
import QuizSummaryCard from '@/components/student/quiz/QuizSummaryCard.jsx'
import { quiz } from '@/data/student.js'

export default function QuizIntroPage() {
  return (
    <StudentShell title="Quiz" parent="Student Log > My Subject > Quiz" current="Quiz">
      <div className="pt-10">
        <SectionTitle icon="/assets/icons/quiz.svg">{quiz.subject}</SectionTitle>
        <QuizSummaryCard>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="inline-flex items-center bg-black px-4 py-2 font-medium text-[#4C4C4C] text-[15px] rounded-[9px]">
              Feedback will be shown after submission
            </div>
            <Link
              to="/student/quiz/attempt"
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
