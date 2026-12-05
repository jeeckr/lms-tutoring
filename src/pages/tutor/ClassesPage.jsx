import { useMemo, useState } from 'react'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import BackHeading from '@/components/tutor/BackHeading.jsx'
import SubjectFilter from '@/components/tutor/SubjectFilter.jsx'
import { SelectField } from '@/components/tutor/fields.jsx'
import ListToolbar from '@/components/tutor/ListToolbar.jsx'
import DataTable, { Cell, Row, Truncate } from '@/components/tutor/DataTable.jsx'
import { ViewLink } from '@/components/tutor/TableAction.jsx'
import Pagination from '@/components/tutor/Pagination.jsx'
import useSearchPagination from '@/components/tutor/useSearchPagination.js'
import { classGroups, formOptions, tutorHome } from '@/data/tutor.js'

const columns = [
  'No',
  'Group Name',
  'Total Students',
  'Latest Topic',
  'Replay Video Upload Date',
  'Notes Upload Date',
  'Quizzes Upload Date',
  'Live Schedule URL',
  'Action',
]

export default function ClassesPage() {
  const [form, setForm] = useState('')
  const rows = useMemo(() => classGroups.filter((item) => !form || String(item.form) === form), [form])
  const list = useSearchPagination(rows)

  return (
    <TutorLayout current="All Classes">
      <div className="divide-y divide-zinc-700 pb-10">
        <div className="py-10 grid grid-cols-3">
          <div className="col-span-3">
            <BackHeading to={tutorHome} title="All Classes" />
          </div>
          <SubjectFilter>
            <SelectField label="Form" value={form} onChange={setForm} options={formOptions} placeholder="All forms" />
          </SubjectFilter>
        </div>

        <div className="w-full pt-10 grid grid-cols-3 gap-8">
          <div className="col-span-3">
            <ListToolbar title="Classes Lists" count={`${list.total} Classes`} search={list.search} onSearch={list.onSearch} />
          </div>
          <div className="col-span-3">
            <DataTable columns={columns}>
              {list.visible.map((item, index) => (
                <Row key={item.id}>
                  <Cell>{index + 1 + (list.page - 1) * 10}</Cell>
                  <Cell>{item.group} <span className="text-gray-200">· Form {item.form}</span></Cell>
                  <Cell>{item.totalStudents}</Cell>
                  <Cell><Truncate>{item.latestTopic}</Truncate></Cell>
                  <Cell>{item.replayDate}</Cell>
                  <Cell>{item.notesDate}</Cell>
                  <Cell>{item.quizDate}</Cell>
                  <Cell><Truncate className="max-w-[14rem]">{item.liveUrl}</Truncate></Cell>
                  <Cell><ViewLink to={`/tutor/classes/${item.id}`} /></Cell>
                </Row>
              ))}
            </DataTable>
            <Pagination page={list.page} pageCount={list.pageCount} onChange={list.onPage} />
          </div>
        </div>
      </div>
    </TutorLayout>
  )
}
