import { quiz, quizQuestions } from '@/data/student.js'

// Grey bar with the quiz title and question count shown above the questions.
export default function QuizTitleBar({ className = '' }) {
  return (
    <div
      className={`inline-flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-[#181818] px-4 py-2 rounded-[9px] w-full ${className}`}
    >
      <span className="text-gray-75 text-[15px] font-bold">{quiz.title}</span>
      <span className="text-[#4D4B4B] text-[15px]">Total: {quizQuestions.length} Questions</span>
    </div>
  )
}
