import { Link, useLocation } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import SectionTitle from '@/components/student/SectionTitle.jsx'
import QuizSummaryCard from '@/components/student/quiz/QuizSummaryCard.jsx'
import { quiz, quizQuestions, sampleQuizAnswers } from '@/data/student.js'

export default function QuizResultPage() {
  const { state } = useLocation()
  const answers = state?.answers ?? sampleQuizAnswers
  const correct = quizQuestions.filter((question, i) => answers[i] === question.correct).length
  const percent = Math.round((correct / quizQuestions.length) * 100)

  return (
    <StudentShell title="Quiz" parent="Student Log > My Subject > Quiz" current="Quiz">
      <div className="pt-10">
        <SectionTitle icon="/assets/icons/quiz.svg">{quiz.subject}</SectionTitle>
        <QuizSummaryCard>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5 mb-8">
            <div className="flex lg:flex-col items-center lg:items-start justify-between gap-4">
              <div className="inline-flex items-center bg-black px-4 py-2 font-medium text-[#4C4C4C] text-[15px] rounded-[9px]">
                Tutor Feedback: &quot;{quiz.feedback}&quot;
              </div>
              <span className="text-white">
                Score: {correct} / {quizQuestions.length} | {percent}%
              </span>
            </div>
            <div className="flex flex-col gap-4">
              <span className="w-full lg:w-auto inline-flex items-center justify-center bg-green-900 px-2 py-2 font-medium text-green-100 rounded-full">
                Submitted Successfully
              </span>
              <span className="text-[#4C4C4C]">Submitted On: {quiz.submittedOn}</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-10">
            <Link
              to="/student/quiz/answers"
              state={{ answers }}
              className="bg-gray-50 hover:bg-gray-200 text-black rounded-full text-center text-sm px-5 py-3 w-full cursor-pointer"
            >
              <span className="text-[16px] font-semibold">View Answers</span>
            </Link>
            <Link
              to="/student/quiz/attempt"
              className="hover:bg-white text-center text-white hover:text-black border border-white rounded-full text-sm px-5 py-3 w-full cursor-pointer"
            >
              <span className="text-[16px] font-semibold">Retry Quiz</span>
            </Link>
          </div>
        </QuizSummaryCard>
      </div>
    </StudentShell>
  )
}
