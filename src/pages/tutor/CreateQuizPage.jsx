import { useState } from 'react'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import QuizSetupForm from '@/components/tutor/QuizSetupForm.jsx'
import QuizQuestionsStep from '@/components/tutor/QuizQuestionsStep.jsx'
import QuizPreviewStep from '@/components/tutor/QuizPreviewStep.jsx'
import SuccessModal from '@/components/tutor/SuccessModal.jsx'
import { hydrateQuestions, syncQuestions } from '@/components/tutor/quizModel.js'
import { emptyQuizSetup, filledQuizSetup, sampleQuiz, tutorHome } from '@/data/tutor.js'

const crumbs = {
  setup: { current: 'Create Quizzes' },
  questions: { current: 'Create Questions' },
  preview: { current: 'Create Questions' },
}

const savedMessages = {
  publish: { title: 'Quiz Published', message: 'Your quiz is now available to the selected class group.' },
  draft: { title: 'Draft Saved', message: 'You can continue editing this quiz later.' },
}

// Three step builder: 1) quiz details, 2) questions and answers, 3) preview and publish.
// `editing` opens step 1 with the details of an existing quiz.
export default function CreateQuizPage({ editing = false }) {
  const [step, setStep] = useState('setup')
  const [setup, setSetup] = useState(editing ? filledQuizSetup : emptyQuizSetup)
  const [questions, setQuestions] = useState(editing ? hydrateQuestions(sampleQuiz) : [])
  const [saved, setSaved] = useState(null)

  const goToQuestions = () => {
    setQuestions((prev) => syncQuestions(prev, setup.totalQuestions))
    setStep('questions')
  }

  return (
    <TutorLayout
      current={crumbs[step].current}
      trail={
        step === 'setup'
          ? undefined
          : [
              { label: 'Home', to: tutorHome },
              { label: 'Create Quizzes', to: '/tutor/create-quiz' },
            ]
      }
    >
      {step === 'setup' && <QuizSetupForm values={setup} onChange={setSetup} onContinue={goToQuestions} />}
      {step === 'questions' && (
        <QuizQuestionsStep
          setup={setup}
          questions={questions}
          onChange={setQuestions}
          onBack={() => setStep('setup')}
          onContinue={() => setStep('preview')}
        />
      )}
      {step === 'preview' && (
        <QuizPreviewStep
          setup={setup}
          questions={questions}
          onBack={() => setStep('questions')}
          onPublish={() => setSaved('publish')}
          onSaveDraft={() => setSaved('draft')}
        />
      )}
      <SuccessModal
        open={Boolean(saved)}
        title={saved ? savedMessages[saved].title : ''}
        message={saved ? savedMessages[saved].message : ''}
        onClose={() => setSaved(null)}
      />
    </TutorLayout>
  )
}
