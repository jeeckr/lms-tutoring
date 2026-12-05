import { useEffect, useMemo, useState } from 'react'
import QuizSummaryHeader from './QuizSummaryHeader.jsx'
import { InputField } from './fields.jsx'
import SubmitButton from './SubmitButton.jsx'

const arrowButton = 'bg-white hover:bg-gray-200 rounded-full size-10 shrink-0 flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white'

function AnswerOption({ name, text, checked, onSelect }) {
  return (
    <label className="flex items-center gap-3 bg-gray-925 text-white rounded-[15px] py-3 px-6 cursor-pointer">
      <input type="radio" name={name} className="sr-only peer" checked={checked} onChange={onSelect} />
      <span className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-white peer-checked:bg-white">
        <span className="w-3 h-3 rounded-full bg-black" />
      </span>
      <span className="text-base">{text}</span>
    </label>
  )
}

// Step 3: walk through the questions as a student would see them, then publish or save a draft.
export default function QuizPreviewStep({ setup, questions, onBack, onPublish, onSaveDraft }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState({})
  const [publishOn, setPublishOn] = useState('')
  const question = questions[current]

  const imageUrl = useMemo(() => {
    const image = question.files.find((file) => file.type.startsWith('image/'))
    return image instanceof Blob ? URL.createObjectURL(image) : null
  }, [question])

  useEffect(() => () => imageUrl && URL.revokeObjectURL(imageUrl), [imageUrl])

  return (
    <div className="space-y-10">
      <QuizSummaryHeader title="Create Question" setup={setup} onBack={onBack} />
      <div className="pt-10">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-2">
            <div className="flex items-center justify-center gap-2 h-full">
              <h1 className="text-center text-[200px] text-gray-75 font-bold">{current + 1}</h1>
              <div className="text-[41px] leading-none text-gray-75 mt-[7rem]">/ {questions.length}</div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-10">
            <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
              <div className="col-span-12">
                <div className="flex flex-col justify-between border border-white gap-10 rounded-[21px] p-12">
                  <div>
                    <div className="flex gap-2 mb-5">
                      <span className="text-white">{current + 1}.</span>
                      <p className="text-white">{question.text || 'Question text is empty'}</p>
                    </div>
                    {imageUrl && <img src={imageUrl} alt="Question attachment" className="w-60" />}
                  </div>
                  <div className="flex flex-col gap-5">
                    {question.answers.map((answer, index) => (
                      <AnswerOption
                        key={answer.id}
                        name={`preview-${question.id}`}
                        text={answer.text || `Answer ${index + 1}`}
                        checked={selected[question.id] === answer.id}
                        onSelect={() => setSelected((prev) => ({ ...prev, [question.id]: answer.id }))}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-center gap-5">
                    <button type="button" className={arrowButton} disabled={current === 0} onClick={() => setCurrent(current - 1)} aria-label="Previous question">
                      <img src="/assets/icons/angle-left.svg" alt="" className="size-3" />
                    </button>
                    <button type="button" className={arrowButton} disabled={current === questions.length - 1} onClick={() => setCurrent(current + 1)} aria-label="Next question">
                      <img src="/assets/icons/angle-right.svg" alt="" className="size-3" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-6">
                <InputField label="Publish On" type="date" value={publishOn} onChange={setPublishOn} required />
              </div>
              <div className="col-span-12 lg:col-span-12">
                <div className="flex items-center justify-between gap-10">
                  <SubmitButton onClick={onPublish}>Publish</SubmitButton>
                  <SubmitButton onClick={onSaveDraft}>Save Draft</SubmitButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
