import DropzoneField from './DropzoneField.jsx'
import { InputField, SelectField, labelClass } from './fields.jsx'
import { createAnswer, toggleCorrect } from './quizModel.js'
import { answerPointOptions, answerTypeOptions } from '@/data/tutor.js'

function CorrectCheckbox({ checked, onChange, label }) {
  return (
    <label className="relative flex items-center justify-center cursor-pointer">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} aria-label={label} />
      <span className="w-10 h-10 flex items-center justify-center rounded-[11px] border border-[#C8C8C8] bg-black peer-checked:bg-white peer-checked:border-gray-400 transition">
        {checked && (
          <svg className="w-4 h-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </span>
    </label>
  )
}

function AnswerRow({ answer, index, canRemove, onChange, onToggle, onRemove }) {
  return (
    <div className="col-span-12">
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8 lg:col-span-9">
          <InputField
            label={`Answer ${index + 1}`}
            value={answer.text}
            onChange={onChange}
            placeholder={`Enter answer ${index + 1}`}
            required
          />
        </div>
        <div className="col-span-4 lg:col-span-3">
          {index === 0 && (
            <span className={`${labelClass} text-center`}>Tick For Correct Answer</span>
          )}
          <div className={`flex items-center justify-center gap-3 ${index === 0 ? '' : 'items-end h-full'}`}>
            <CorrectCheckbox checked={answer.correct} onChange={onToggle} label={`Mark answer ${index + 1} as correct`} />
            {canRemove && (
              <button
                type="button"
                onClick={onRemove}
                aria-label={`Remove answer ${index + 1}`}
                className="bg-white hover:bg-gray-200 rounded-full size-8 shrink-0 flex items-center justify-center cursor-pointer"
              >
                <img src="/assets/icons/trash.svg" alt="" className="size-4 invert" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// One question of the builder. `onChange` receives the updated question.
export default function QuestionForm({ number, question, onChange, onRemove }) {
  const patch = (changes) => onChange({ ...question, ...changes })
  const patchAnswer = (answerId, changes) =>
    patch({ answers: question.answers.map((a) => (a.id === answerId ? { ...a, ...changes } : a)) })

  return (
    <div className="pt-10">
      <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
        <div className="col-span-12 lg:col-span-2">
          <h1 className="text-center text-[200px] font-bold">{number}</h1>
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="mx-auto flex items-center gap-2 text-gray-200 hover:text-white cursor-pointer"
            >
              <img src="/assets/icons/trash.svg" alt="" className="size-4" />
              Remove question
            </button>
          )}
        </div>
        <div className="col-span-12 lg:col-span-10">
          <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
            <div className="col-span-12">
              <InputField label="Question" value={question.text} onChange={(text) => patch({ text })} placeholder="Enter question" required />
            </div>
            <DropzoneField
              label="image or media attachment"
              files={question.files}
              onChange={(files) => patch({ files })}
            />
            <div className="col-span-12 lg:col-span-6">
              <SelectField label="Type Of Answer" value={question.type} onChange={(type) => patch({ type })} options={answerTypeOptions} placeholder="Select type of answer" />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <SelectField label="Answer Point Mark" value={question.point} onChange={(point) => patch({ point })} options={answerPointOptions} placeholder="Select answer point" />
            </div>
            {question.answers.map((answer, index) => (
              <AnswerRow
                key={answer.id}
                answer={answer}
                index={index}
                canRemove={question.answers.length > 2}
                onChange={(text) => patchAnswer(answer.id, { text })}
                onToggle={() => onChange(toggleCorrect(question, answer.id))}
                onRemove={() => patch({ answers: question.answers.filter((a) => a.id !== answer.id) })}
              />
            ))}
            <div className="col-span-6 lg:col-span-12">
              <button
                type="button"
                onClick={() => patch({ answers: [...question.answers, createAnswer()] })}
                className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-8 py-3 w-full lg:w-auto cursor-pointer"
              >
                <span className="text-black text-[16px] font-semibold">Add Answer</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
