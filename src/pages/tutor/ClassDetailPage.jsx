import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import BackHeading from '@/components/tutor/BackHeading.jsx'
import SummaryCard from '@/components/tutor/SummaryCard.jsx'
import ListToolbar from '@/components/tutor/ListToolbar.jsx'
import DataTable, { Cell, Row, Truncate } from '@/components/tutor/DataTable.jsx'
import { EditableValue } from '@/components/tutor/TableAction.jsx'
import useSearchPagination from '@/components/tutor/useSearchPagination.js'
import { getClassGroup, getClassTopics, subjectInfo, tutorHome } from '@/data/tutor.js'

const columns = [
  'No',
  'Topic',
  'Replay Video Upload Date',
  'Notes Upload Date',
  'Quizzes Upload Date',
  'Live Schedule URL',
  'Schedule Date | Time',
]

export default function ClassDetailPage() {
  const { classId } = useParams()
  const group = getClassGroup(classId)
  const topics = useMemo(() => getClassTopics(group.id), [group.id])
  const list = useSearchPagination(topics)

  return (
    <TutorLayout
      current="View Class"
      trail={[
        { label: 'Home', to: tutorHome },
        { label: 'All Classes', to: '/tutor/classes' },
      ]}
    >
      <div className="space-y-10 pb-10">
        <div className="pt-10 grid grid-cols-3">
          <div className="col-span-3">
            <BackHeading to="/tutor/classes" title="View Class" />
          </div>
          <SummaryCard
            icon="/assets/icons/presentation.svg"
            label="Class Name"
            name={group.group}
            strip={subjectInfo.name}
            info={`Form: ${group.form} | Total Students: ${group.totalStudents}`}
          />
        </div>

        <div className="w-full pt-10 grid grid-cols-3 gap-8">
          <div className="col-span-3">
            <ListToolbar title="Topic Lists" count={`${list.total} Topic`} search={list.search} onSearch={list.onSearch} />
          </div>
          <div className="col-span-3">
            <DataTable columns={columns}>
              {list.visible.map((item, index) => (
                <Row key={item.id}>
                  <Cell>{index + 1}</Cell>
                  <Cell><Truncate className="max-w-[12rem]">{item.topic}</Truncate></Cell>
                  <Cell><EditableValue value={item.replayDate} to="/tutor/upload-replay" label="Edit replay video" /></Cell>
                  <Cell><EditableValue value={item.notesDate} to="/tutor/upload-notes/edit" label="Edit notes" /></Cell>
                  <Cell><EditableValue value={item.quizDate} to="/tutor/create-quiz/edit" label="Edit quiz" /></Cell>
                  <Cell><Truncate className="max-w-[9rem]">{item.liveUrl}</Truncate></Cell>
                  <Cell><EditableValue value={item.scheduleDate} to="/tutor/schedule-class/edit" label="Edit schedule" /></Cell>
                </Row>
              ))}
            </DataTable>
          </div>
        </div>
      </div>
    </TutorLayout>
  )
}
