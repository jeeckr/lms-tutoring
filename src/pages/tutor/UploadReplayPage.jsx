import { useState } from 'react'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import FormScreen, { FormCol } from '@/components/tutor/FormScreen.jsx'
import { InputField, SelectField, fieldSetter } from '@/components/tutor/fields.jsx'
import DropzoneField from '@/components/tutor/DropzoneField.jsx'
import SubmitButton from '@/components/tutor/SubmitButton.jsx'
import SuccessModal from '@/components/tutor/SuccessModal.jsx'
import { emptyReplay, formOptions, groupOptions, topicOptions, tutorHome } from '@/data/tutor.js'

export default function UploadReplayPage() {
  const [values, setValues] = useState(emptyReplay)
  const [files, setFiles] = useState([])
  const [saved, setSaved] = useState(false)
  const set = fieldSetter(setValues)

  return (
    <TutorLayout current="Upload Replay Video">
      <FormScreen backTo={tutorHome} title="Upload Replay Video">
        <FormCol span="half">
          <SelectField label="Form" value={values.form} onChange={set('form')} options={formOptions} placeholder="Select form" />
        </FormCol>
        <FormCol span="half">
          <SelectField label="Class Group" value={values.group} onChange={set('group')} options={groupOptions} placeholder="Select class group" />
        </FormCol>
        <FormCol>
          <SelectField label="Topic Name" value={values.topic} onChange={set('topic')} options={topicOptions} placeholder="Select topic name" />
        </FormCol>
        <DropzoneField label="Study Notes And Reference Materials" files={files} onChange={setFiles} />
        <FormCol span="half">
          <InputField label="Start Date" type="date" value={values.startDate} onChange={set('startDate')} required />
        </FormCol>
        <FormCol span="half">
          <InputField label="End Date" type="date" value="" onChange={() => {}} placeholder="Select time" disabled className="disabled:bg-[#777777]" />
        </FormCol>
        <FormCol>
          <SubmitButton onClick={() => setSaved(true)}>Upload Replay Video</SubmitButton>
        </FormCol>
      </FormScreen>
      <SuccessModal
        open={saved}
        title="Replay Video Uploaded"
        message="Students in this class can now watch the replay."
        onClose={() => setSaved(false)}
      />
    </TutorLayout>
  )
}
