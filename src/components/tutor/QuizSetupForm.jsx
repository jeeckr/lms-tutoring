import FormScreen, { FormCol } from './FormScreen.jsx'
import { InputField, SelectField, fieldSetter } from './fields.jsx'
import SubmitButton from './SubmitButton.jsx'
import {
  attemptOptions,
  autoMarkOptions,
  estimatedTimeOptions,
  formOptions,
  groupOptions,
  topicOptions,
  tutorHome,
} from '@/data/tutor.js'

// Step 1: quiz details (topic, schedule, attempts, scoring).
export default function QuizSetupForm({ values, onChange, onContinue }) {
  const set = fieldSetter(onChange)

  return (
    <FormScreen backTo={tutorHome} title="Create Quizzes">
      <FormCol>
        <SelectField label="Topic Name" value={values.topic} onChange={set('topic')} options={topicOptions} placeholder="Select topic name" />
      </FormCol>
      <FormCol span="half">
        <SelectField label="Form" value={values.form} onChange={set('form')} options={formOptions} placeholder="Select form" />
      </FormCol>
      <FormCol span="half">
        <SelectField label="Class Group" value={values.group} onChange={set('group')} options={groupOptions} placeholder="Select class group" />
      </FormCol>
      <FormCol span="half">
        <InputField label="Start Date" type="date" value={values.startDate} onChange={set('startDate')} required />
      </FormCol>
      <FormCol span="half">
        <InputField label="End Date" type="date" value={values.endDate} onChange={set('endDate')} required />
      </FormCol>
      <FormCol span="half">
        <SelectField label="Estimated Time" value={values.estimatedTime} onChange={set('estimatedTime')} options={estimatedTimeOptions} placeholder="Select estimated time" />
      </FormCol>
      <FormCol span="half">
        <SelectField label="Attempts Time" value={values.attempts} onChange={set('attempts')} options={attemptOptions} placeholder="Select attempts time" />
      </FormCol>
      <FormCol span="half">
        <InputField label="Max Score" type="number" min="1" value={values.maxScore} onChange={set('maxScore')} placeholder="Enter max score" required />
      </FormCol>
      <FormCol span="half">
        <InputField label="Total Questions" type="number" min="1" max="50" value={values.totalQuestions} onChange={set('totalQuestions')} placeholder="Enter total question" required />
      </FormCol>
      <FormCol span="half">
        <SelectField label="Auto Mark" value={values.autoMark} onChange={set('autoMark')} options={autoMarkOptions} placeholder="Select auto mark" />
      </FormCol>
      <FormCol>
        <SubmitButton onClick={onContinue}>Continue</SubmitButton>
      </FormCol>
    </FormScreen>
  )
}
