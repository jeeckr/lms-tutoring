import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import SectionTitle from '@/components/student/SectionTitle.jsx'
import ArrowButton from '@/components/student/ArrowButton.jsx'
import AnswerOption from '@/components/student/quiz/AnswerOption.jsx'
import QuizTitleBar from '@/components/student/quiz/QuizTitleBar.jsx'
import { fmtDay, fmtTime, getQuiz } from '@/data/student.js'

// Answer one question at a time; Submit sends the chosen options to the result screen.
export default function QuizAttemptPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const quiz = getQuiz(params.get('id'))
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState(() => quiz.questions.map(() => null))
  const question = quiz.questions[index]
  const total = quiz.questions.length
  const answered = answers.filter((value) => value !== null).length

  const choose = (optionIndex) =>
    setAnswers((current) => current.map((value, i) => (i === index ? optionIndex : value)))
  const go = (step) => setIndex((current) => Math.min(total - 1, Math.max(0, current + step)))
  const submit = () => {
    const now = new Date()
    navigate(`/student/quiz/result?id=${quiz.id}`, {
      state: { answers, submittedOn: `${fmtDay(now)} | ${fmtTime(now)}` },
    })
  }

  return (
    <StudentShell title="Quiz" parent="Student Log > My Subject" current="Quiz">
      <div className="w-full pt-10 pb-10">
        <SectionTitle icon="/assets/icons/quiz.svg">{quiz.subject}</SectionTitle>
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
          <div className="col-span-12">
            <QuizTitleBar quiz={quiz} className="mb-5" />
          </div>
          <div className="col-span-12 lg:col-span-8">
            <div className="flex flex-col justify-between border border-white gap-10 rounded-[21px] p-6 sm:p-12">
              <div className="flex gap-2">
                <span className="text-white">{question.id}.</span>
                <p className="text-white mb-5">{question.text}</p>
              </div>
              <div className="flex flex-col gap-5">
                {question.options.map((option, optionIndex) => (
                  <AnswerOption
                    key={option}
                    name="answer"
                    text={option}
                    checked={answers[index] === optionIndex}
                    onChange={() => choose(optionIndex)}
                  />
                ))}
              </div>
              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-5">
                <button
                  type="button"
                  onClick={submit}
                  className="bg-gray-50 hover:bg-gray-200 text-black rounded-full text-center text-sm px-5 py-3 w-full sm:w-[185px] cursor-pointer"
                >
                  <span className="text-[16px] font-semibold">Submit ({answered}/{total})</span>
                </button>
                <div className="flex items-center gap-5">
                  <ArrowButton direction="left" size="size-8" onClick={() => go(-1)} disabled={index === 0} />
                  <ArrowButton direction="right" size="size-8" onClick={() => go(1)} disabled={index === total - 1} />
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center justify-center h-full">
              <div className="text-[140px] sm:text-[220px] lg:text-[240px] font-bold leading-none text-gray-75">{question.id}</div>
              <div className="text-[50px] lg:text-[70px] leading-none text-gray-75">/{total}</div>
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
