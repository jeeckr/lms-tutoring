import { useLocation } from 'react-router-dom'
import StudentShell from '@/components/student/StudentShell.jsx'
import SectionTitle from '@/components/student/SectionTitle.jsx'
import BackButton from '@/components/student/BackButton.jsx'
import AnswerOption from '@/components/student/quiz/AnswerOption.jsx'
import QuizTitleBar from '@/components/student/quiz/QuizTitleBar.jsx'
import { quiz, quizQuestions, sampleQuizAnswers } from '@/data/student.js'

// Read-only review: right answers in green, a wrong choice in red.
function toneFor(question, optionIndex, chosen) {
  if (optionIndex === question.correct) return 'correct'
  if (optionIndex === chosen) return 'wrong'
  return 'default'
}

export default function QuizAnswersPage() {
  const { state } = useLocation()
  const answers = state?.answers ?? sampleQuizAnswers

  return (
    <StudentShell title="Quiz" parent="Student Log > My Subject > Quiz" current="Quiz">
      <div className="w-full pt-10">
        <div className="grid grid-cols-12">
          <div className="col-span-12 mb-10">
            <div className="flex items-center gap-10">
              <BackButton to="/student/quiz/result" />
              <h6 className="text-[20px] text-gray-75 font-semibold">View Answers</h6>
            </div>
          </div>
          <div className="col-span-12 grid grid-cols-12">
            <SectionTitle icon="/assets/icons/quiz.svg" className="col-span-12 mb-6">{quiz.subject}</SectionTitle>
            <div className="col-span-12 mb-10 lg:mb-20">
              <QuizTitleBar />
            </div>
            <div className="col-span-12 grid grid-cols-12 gap-10">
              <div className="col-span-12 lg:col-span-8">
                <div className="flex flex-col gap-10">
                  {quizQuestions.map((question, i) => (
                    <div key={question.id} className="flex flex-col justify-between border border-white gap-10 rounded-[21px] p-12">
                      <div className="flex gap-2">
                        <span className="text-white">{question.id}.</span>
                        <p className="text-white mb-5">{question.text}</p>
                      </div>
                      <div className="flex flex-col gap-5">
                        {question.options.map((option, optionIndex) => (
                          <AnswerOption
                            key={option}
                            name={`answer-${question.id}`}
                            text={option}
                            checked={answers[i] === optionIndex}
                            onChange={() => {}}
                            disabled
                            tone={toneFor(question, optionIndex, answers[i])}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  )
}
