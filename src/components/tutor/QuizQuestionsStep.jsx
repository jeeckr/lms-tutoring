import QuizSummaryHeader from './QuizSummaryHeader.jsx'
import QuestionForm from './QuestionForm.jsx'
import SubmitButton from './SubmitButton.jsx'
import { createQuestion } from './quizModel.js'

// Step 2: build every question of the quiz (add / remove questions and answers).
export default function QuizQuestionsStep({ setup, questions, onChange, onBack, onContinue }) {
  const update = (id, next) => onChange(questions.map((q) => (q.id === id ? next : q)))
  const remove = (id) => onChange(questions.filter((q) => q.id !== id))

  return (
    <div className="space-y-10">
      <QuizSummaryHeader title="Create Question" setup={setup} onBack={onBack} />
      {questions.map((question, index) => (
        <QuestionForm
          key={question.id}
          number={index + 1}
          question={question}
          onChange={(next) => update(question.id, next)}
          onRemove={questions.length > 1 ? () => remove(question.id) : undefined}
        />
      ))}
      <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
        <div className="col-span-12 lg:col-span-2" />
        <div className="col-span-12 lg:col-span-10 flex flex-col gap-5">
          <button
            type="button"
            onClick={() => onChange([...questions, createQuestion()])}
            className="border border-white/30 hover:bg-white/10 rounded-full text-sm px-8 py-3 w-full cursor-pointer"
          >
            <span className="text-white text-[16px] font-semibold">Add Question</span>
          </button>
          <SubmitButton onClick={onContinue}>Continue</SubmitButton>
        </div>
      </div>
    </div>
  )
}
