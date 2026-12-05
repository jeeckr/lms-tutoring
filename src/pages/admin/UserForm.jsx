import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import EntityForm from '@/components/admin/EntityForm.jsx'
import { accountStatusOptions, findById, parents, students, tutors } from '@/data/admin.js'

const ROLES = {
  student: { label: 'Student', path: '/admin/users/students', list: students },
  parent: { label: 'Parent', path: '/admin/users/parents', list: parents },
  tutor: { label: 'Tutor', path: '/admin/users/tutors', list: tutors },
}

// Add / edit form shared by students, parents and tutors.
export default function UserForm({ role, mode }) {
  const { userId } = useParams()
  const { label, path, list } = ROLES[role]
  const isEdit = mode === 'edit'
  const current = isEdit ? findById(list, userId) : null

  const fields = [
    { name: 'name', label: `${label} Name` },
    { name: 'email', label: 'Email', type: 'email' },
    ...(role === 'student' ? [{ name: 'password', label: 'Password', type: 'password' }] : []),
    { name: 'status', label: 'Status Account', type: 'select', options: accountStatusOptions },
  ]

  const initialValues = {
    name: current?.name ?? '',
    email: current?.email ?? '',
    password: '',
    status: current?.status ?? 'Active',
  }

  return (
    <AdminLayout>
      <EntityForm
        key={userId ?? 'new'}
        heading="User Management"
        title={isEdit ? `Edit ${label} Details` : `Add New ${label}`}
        backTo={path}
        fields={fields}
        initialValues={initialValues}
        submitLabel={isEdit ? `Update ${label}` : `Add ${label}`}
      />
    </AdminLayout>
  )
}
