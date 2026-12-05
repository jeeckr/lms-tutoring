import { useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout.jsx'
import BackHeader from '@/components/admin/BackHeader.jsx'
import GroupLabel from '@/components/admin/GroupLabel.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import ProfileCard, { ProfileField, ProfileSection } from '@/components/admin/ProfileCard.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import SectionHeading from '@/components/admin/SectionHeading.jsx'
import StatusText from '@/components/admin/StatusText.jsx'
import TableShell from '@/components/admin/TableShell.jsx'
import { Td, Tr } from '@/components/admin/TableCells.jsx'
import { getTutorDetail } from '@/data/admin.js'

const HEADERS = ['No', 'Subject', 'Class Group', 'Class Group Status', 'Pending Replay Upload', 'Total Student', 'Action']

export default function TutorDetail() {
  const { tutorId } = useParams()
  const tutor = getTutorDetail(tutorId)
  const { subjects } = tutor

  return (
    <AdminLayout>
      <PageHeading title="User Management">
        <BackHeader to="/admin/users/tutors" title="View Tutor Details" />
      </PageHeading>
      <div className="space-y-10">
        <ProfileCard title="Tutor Details">
          <ProfileSection image={tutor.photo}>
            <ProfileField label="Tutor Name" wide>
              {tutor.name}
            </ProfileField>
            <ProfileField label="Email">{tutor.email}</ProfileField>
            <ProfileField label="Status Account">
              <StatusText status={tutor.status} />
            </ProfileField>
          </ProfileSection>
        </ProfileCard>

        <div className="space-y-5">
          <SectionHeading title="Subject List" subtitle={`${subjects.length} ${subjects.length === 1 ? 'subject' : 'subjects'}`} />
          <TableShell headers={HEADERS}>
            {subjects.map((entry, subjectIndex) =>
              entry.groups.map((group, groupIndex) => (
                <Tr key={group.id}>
                  {groupIndex === 0 && (
                    <>
                      <Td rowSpan={entry.groups.length}>{subjectIndex + 1}</Td>
                      <Td rowSpan={entry.groups.length}>{entry.subject}</Td>
                    </>
                  )}
                  <Td>
                    <GroupLabel group={group.group} form={group.form} />
                  </Td>
                  <Td>
                    <StatusText status={group.status} />
                  </Td>
                  <Td className={group.pendingReplay ? 'text-[#EF9313]' : ''}>{group.pendingReplay || '-'}</Td>
                  <Td>{group.students}</Td>
                  <Td>
                    <RowActions>
                      <IconAction icon="eye" label="View" to={`/admin/users/tutors/${tutor.id}/replays/${group.id}`} />
                    </RowActions>
                  </Td>
                </Tr>
              )),
            )}
          </TableShell>
        </div>
      </div>
    </AdminLayout>
  )
}
