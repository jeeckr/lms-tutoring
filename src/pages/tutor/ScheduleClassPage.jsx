import { useState } from 'react'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import FormScreen, { FormCol } from '@/components/tutor/FormScreen.jsx'
import { InputField, SelectField, fieldSetter } from '@/components/tutor/fields.jsx'
import DropzoneField from '@/components/tutor/DropzoneField.jsx'
import SubmitButton from '@/components/tutor/SubmitButton.jsx'
import SuccessModal from '@/components/tutor/SuccessModal.jsx'
import { emptySchedule, existingScheduleFiles, filledSchedule, formOptions, groupOptions, tutorHome } from '@/data/tutor.js'

// `editing` opens the screen with the details of an already scheduled class.
export default function ScheduleClassPage({ editing = false }) {
  const [values, setValues] = useState(editing ? filledSchedule : emptySchedule)
  const [files, setFiles] = useState(editing ? existingScheduleFiles : [])
  const [saved, setSaved] = useState(false)
  const set = fieldSetter(setValues)

  return (
    <TutorLayout current="Schedule New Class">
      <FormScreen backTo={tutorHome} title="Schedule New Class">
        <FormCol>
          <InputField label="Topic Name" value={values.topic} onChange={set('topic')} placeholder="Enter topic name" required />
        </FormCol>
        <FormCol span="half">
          <SelectField label="Form" value={values.form} onChange={set('form')} options={formOptions} placeholder="Select form" />
        </FormCol>
        <FormCol span="half">
          <SelectField label="Class Group" value={values.group} onChange={set('group')} options={groupOptions} placeholder="Select class group" />
        </FormCol>
        <FormCol span="half">
          <InputField label="Date" type="date" value={values.date} onChange={set('date')} required />
        </FormCol>
        <FormCol span="half">
          <InputField label="Time" type="time" value={values.time} onChange={set('time')} placeholder="Select time" required />
        </FormCol>
        <FormCol>
          <InputField label="Zoom URL" value={values.zoomUrl} onChange={set('zoomUrl')} placeholder="Enter zoom url" required />
        </FormCol>
        <DropzoneField label="Study Notes And Reference Materials" files={files} onChange={setFiles} />
        <FormCol>
          <SubmitButton onClick={() => setSaved(true)}>Confirm Schedule</SubmitButton>
        </FormCol>
      </FormScreen>
      <SuccessModal
        open={saved}
        title="Class Scheduled"
        message="Your class has been added to the calendar."
        onClose={() => setSaved(false)}
      />
    </TutorLayout>
  )
}
