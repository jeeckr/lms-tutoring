// Grey bar with the quiz title and question count shown above the questions.
export default function QuizTitleBar({ quiz, className = '' }) {
  return (
    <div
      className={`inline-flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-[#181818] px-4 py-2 rounded-[9px] w-full ${className}`}
    >
      <span className="text-gray-75 text-[15px] font-bold wrap-break-word">{quiz.title}</span>
      <span className="text-gray-400 text-[15px] whitespace-nowrap">Total: {quiz.questions.length} Questions</span>
    </div>
  )
}
