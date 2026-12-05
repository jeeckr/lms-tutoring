import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import ProfileCard, { ProfileField, ProfileSection } from '@/components/admin/ProfileCard.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import TableShell from '@/components/admin/TableShell.jsx'
import { Td, Tr } from '@/components/admin/TableCells.jsx'
import { getParentDetail } from '@/data/admin.js'

const HEADERS = [
  'No',
  'Dashboard Access',
  'Children Name',
  'Subjects Enrolled',
  'Subscription Status',
  'Subscription Plan',
  'Action',
]

export default function ParentDetail() {
  const { parentId } = useParams()
  const parent = getParentDetail(parentId)
  const { children } = parent

  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <BackHeader to="/admin/users/parents" title="View Parent Details" />
      </PageHeading>
      <div className="space-y-10">
        <ProfileCard title="Parent Details">
          <ProfileSection icon="user-black">
            <ProfileField label="Parent Name" wide>
              {parent.name}
            </ProfileField>
            <ProfileField label="Email">{parent.email}</ProfileField>
            <ProfileField label="Status Account">
              <StatusText status={parent.status} />
            </ProfileField>
          </ProfileSection>
        </ProfileCard>

        <div className="space-y-5">
          <SectionHeading title="Children List" subtitle={`${children.length} ${children.length === 1 ? 'child' : 'children'}`} />
          <TableShell headers={HEADERS}>
            {children.map((child, childIndex) =>
              child.subjects.map((row, rowIndex) => (
                <Tr key={`${child.id}-${row.subject}`}>
                  {rowIndex === 0 && (
                    <>
                      <Td rowSpan={child.subjects.length}>{childIndex + 1}</Td>
                      <Td rowSpan={child.subjects.length}>
                        <StatusText status={child.dashboardAccess} />
                      </Td>
                      <Td rowSpan={child.subjects.length}>{child.name}</Td>
                    </>
                  )}
                  <Td>{row.subject}</Td>
                  <Td>
                    <StatusText status={row.status} />
                  </Td>
                  <Td>{row.plan}</Td>
                  {rowIndex === 0 && (
                    <Td rowSpan={child.subjects.length}>
                      <RowActions>
                        <IconAction icon="eye" label="View" to={`/admin/users/parents/${parent.id}/children/${child.id}`} />
                      </RowActions>
                    </Td>
                  )}
                </Tr>
              )),
            )}
          </TableShell>
        </div>
      </div>
    </AdminLayout>
  )
}
