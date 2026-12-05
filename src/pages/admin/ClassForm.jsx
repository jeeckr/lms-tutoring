import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import EntityForm from '@/components/admin/EntityForm.jsx'
import { classFormOptions, classFormValues } from '@/data/admin.js'

const FIELDS_BASE = [
  { name: 'groupName', label: 'Class Group Name', placeholder: 'Enter class group name' },
  { name: 'tutor', label: 'Assign Tutor', type: 'select', options: classFormOptions.tutors },
  { name: 'date', label: 'Schedule Date', type: 'date', half: true },
  { name: 'time', periodName: 'period', label: 'Schedule Time', type: 'time', half: true },
  { name: 'status', label: 'Status', type: 'select', options: classFormOptions.statuses },
]

const EMPTY_VALUES = { subject: '', groupName: '', tutor: '', date: '', period: 'PM', time: '20:00', status: '' }

// Add (mode="add") and edit (mode="edit") share the same form. The subject is locked when editing.
export default function ClassForm({ mode }) {
  const { classId } = useParams()
  const isEdit = mode === 'edit'
  const fields = [
    {
      name: 'subject',
      label: 'Subject',
      type: 'select',
      options: classFormOptions.subjects,
      placeholder: 'Select subject',
      disabled: isEdit,
    },
    ...FIELDS_BASE.map((field) =>
      isEdit || field.type !== 'select' ? field : { ...field, placeholder: `Select ${field.name}` },
    ),
  ]

  return (
    <AdminLayout>
      <EntityForm
        key={classId ?? 'new'}
        heading="Classes"
        title={isEdit ? 'Edit Class' : 'Add Class'}
        backTo="/admin/classes"
        fields={fields}
        initialValues={isEdit ? classFormValues(classId) : EMPTY_VALUES}
        submitLabel={isEdit ? 'Update Class' : 'Add Class'}
      />
    </AdminLayout>
  )
}
