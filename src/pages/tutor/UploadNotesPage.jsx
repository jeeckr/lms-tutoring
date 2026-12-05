import { useState } from 'react'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import FormScreen, { FormCol } from '@/components/tutor/FormScreen.jsx'
import { SelectField, fieldSetter } from '@/components/tutor/fields.jsx'
import DropzoneField from '@/components/tutor/DropzoneField.jsx'
import SubmitButton from '@/components/tutor/SubmitButton.jsx'
import SuccessModal from '@/components/tutor/SuccessModal.jsx'
import { emptyMaterial, existingNotes, filledMaterial, formOptions, groupOptions, topicOptions, tutorHome } from '@/data/tutor.js'

// `editing` opens the screen with the selections of already uploaded materials.
export default function UploadNotesPage({ editing = false }) {
  const [values, setValues] = useState(editing ? filledMaterial : emptyMaterial)
  const [files, setFiles] = useState(editing ? existingNotes : [])
  const [saved, setSaved] = useState(false)
  const set = fieldSetter(setValues)

  return (
    <TutorLayout current="Upload Study Notes And Reference Materials">
      <FormScreen backTo={tutorHome} title="Upload Study Notes And Reference Materials">
        <FormCol>
          <SelectField label="Topic Name" value={values.topic} onChange={set('topic')} options={topicOptions} placeholder="Select topic name" />
        </FormCol>
        <FormCol span="half">
          <SelectField label="Form" value={values.form} onChange={set('form')} options={formOptions} placeholder="Select form" />
        </FormCol>
        <FormCol span="half">
          <SelectField label="Class Group" value={values.group} onChange={set('group')} options={groupOptions} placeholder="Select class group" />
        </FormCol>
        <DropzoneField label="Study Notes And Reference Materials" files={files} onChange={setFiles} />
        <FormCol>
          <SubmitButton onClick={() => setSaved(true)}>Confirm Schedule</SubmitButton>
        </FormCol>
      </FormScreen>
      <SuccessModal
        open={saved}
        title="Materials Uploaded"
        message="Your study notes and reference materials are now available."
        onClose={() => setSaved(false)}
      />
    </TutorLayout>
  )
}
