import { quiz, quizQuestions } from '@/data/student.js'

const metaItems = [
  { icon: '/assets/icons/calendar.svg', text: `Due Date: ${quiz.dueDate}` },
  { icon: '/assets/icons/undo.svg', text: `Attempts Left: ${quiz.attemptsLeft}` },
  { icon: '/assets/icons/clock.svg', text: `Estimated Time: ${quiz.estimatedTime}` },
  { icon: '/assets/icons/quiz.svg', text: `Total Questions: ${quizQuestions.length}` },
]

// Quiz title, level and the due date / attempts / time / questions strip.
// `children` is the footer (start button, or score + actions).
export default function QuizSummaryCard({ children }) {
  return (
    <div className="bg-gray-990 rounded-[21px] p-8">
      <h6 className="text-white text-[15px] font-bold mb-1">{quiz.title}</h6>
      <p className="text-gray-200 text-[12px] mb-8">{quiz.level}</p>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-t border-b border-[#2C2C2C] py-5 lg:pr-5 mb-5">
        {metaItems.map((item) => (
          <div key={item.icon} className="flex gap-2">
            <img src={item.icon} alt="" className="size-6" />
            <span className="text-white">{item.text}</span>
          </div>
        ))}
      </div>
      {children}
    </div>
  )
}
