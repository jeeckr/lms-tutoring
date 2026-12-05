import AdminLayout from '@/components/layout/AdminLayout.jsx'
import GroupLabel from '@/components/admin/GroupLabel.jsx'
import IconAction from '@/components/admin/IconAction.jsx'
import ListSection from '@/components/admin/ListSection.jsx'
import ListToolbar from '@/components/admin/ListToolbar.jsx'
import PageHeading from '@/components/admin/PageHeading.jsx'
import RowActions from '@/components/admin/RowActions.jsx'
import TableShell from '@/components/admin/TableShell.jsx'
import { Td, Tr } from '@/components/admin/TableCells.jsx'
import { MATERIAL_KINDS } from '@/components/admin/materialKinds.js'
import useSearch from '@/components/admin/useSearch.js'
import { materialTutors } from '@/data/admin.js'

// Tutors with their class groups and number of uploads. kind = "replay" | "notes".
export default function MaterialList({ kind }) {
  const config = MATERIAL_KINDS[kind]
  const { query, setQuery, filtered } = useSearch(materialTutors)
  const total = materialTutors.reduce((sum, entry) => sum + entry.groups.reduce((n, g) => n + g[config.countKey], 0), 0)
  const headers = ['No', 'Tutor Name', 'Subject', 'Group Class', config.uploadColumn, 'Action']

  return (
    <AdminLayout>
      <PageHeading title="Study Materials">
        <ListToolbar title={config.listTitle} count={`${total} ${config.unit}`} />
      </PageHeading>
      <ListSection query={query} onQueryChange={setQuery}>
        <TableShell headers={headers}>
          {filtered.map((entry, index) =>
            entry.groups.map((group, groupIndex) => (
              <Tr key={group.id}>
                {groupIndex === 0 && (
                  <>
                    <Td rowSpan={entry.groups.length}>{index + 1}</Td>
                    <Td rowSpan={entry.groups.length}>{entry.tutor}</Td>
                    <Td rowSpan={entry.groups.length}>{entry.subject}</Td>
                  </>
                )}
                <Td>
                  <GroupLabel group={group.group} form={group.form} />
                </Td>
                <Td>{group[config.countKey]}</Td>
                <Td>
                  <RowActions>
                    <IconAction icon="eye" label="View" to={`${config.path}/${group.id}`} />
                  </RowActions>
                </Td>
              </Tr>
            )),
          )}
        </TableShell>
      </ListSection>
    </AdminLayout>
  )
}
