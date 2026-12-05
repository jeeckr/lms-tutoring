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
import { formOptions, groupOptions, studentSubscriptions, subscriptionStatusClass, tutorHome } from '@/data/tutor.js'

const columns = ['No', 'Student Name', 'Subscription Plan', 'Start Date', 'End Date', 'Status', 'Action']

export default function StudentSubscriptionPage() {
  const [filters, setFilters] = useState({ form: '', group: '' })
  const setFilter = (key) => (value) => setFilters((prev) => ({ ...prev, [key]: value }))
  const rows = useMemo(
    () =>
      studentSubscriptions.filter(
        (item) => (!filters.form || String(item.form) === filters.form) && (!filters.group || item.group === filters.group),
      ),
    [filters],
  )
  const list = useSearchPagination(rows)

  return (
    <TutorLayout current="Students Subscription">
      <div className="divide-y divide-zinc-700 pb-10">
        <div className="py-10 grid grid-cols-3">
          <div className="col-span-3">
            <BackHeading to={tutorHome} title="Students Subscription" />
          </div>
          <SubjectFilter className="col-span-3 lg:col-span-2">
            <form action="#" className="flex flex-col lg:flex-row gap-5" onSubmit={(e) => e.preventDefault()}>
              <SelectField label="Form" value={filters.form} onChange={setFilter('form')} options={formOptions} placeholder="All forms" />
              <SelectField label="Class Group" value={filters.group} onChange={setFilter('group')} options={groupOptions} placeholder="All class groups" />
            </form>
          </SubjectFilter>
        </div>

        <div className="w-full pt-10 grid grid-cols-3 gap-8">
          <div className="col-span-3">
            <ListToolbar title="Students Lists" count={`${list.total} Students`} search={list.search} onSearch={list.onSearch} />
          </div>
          <div className="col-span-3">
            <DataTable columns={columns}>
              {list.visible.map((student, index) => (
                <Row key={student.id}>
                  <Cell>{index + 1 + (list.page - 1) * 10}</Cell>
                  <Cell><Truncate>{student.name}</Truncate></Cell>
                  <Cell>{student.plan}</Cell>
                  <Cell>{student.startDate}</Cell>
                  <Cell>{student.endDate}</Cell>
                  <Cell><span className={subscriptionStatusClass[student.status]}>{student.status}</span></Cell>
                  <Cell><ViewLink to={`/tutor/student-subscription/${student.id}`} /></Cell>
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
