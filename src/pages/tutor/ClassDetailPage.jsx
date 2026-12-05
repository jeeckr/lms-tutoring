import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import BackHeading from '@/components/tutor/BackHeading.jsx'
import SummaryCard from '@/components/tutor/SummaryCard.jsx'
import ListToolbar from '@/components/tutor/ListToolbar.jsx'
import DataTable, { Cell, Row } from '@/components/tutor/DataTable.jsx'
import { EditableValue } from '@/components/tutor/TableAction.jsx'
import { classSummary, classTopics, subjectInfo, tutorHome } from '@/data/tutor.js'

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
  return (
    <TutorLayout
      current="View Class"
      trail={[
        { label: 'Home', to: tutorHome },
        { label: 'All Classes', to: '/tutor/classes' },
      ]}
    >
      <div className="space-y-10">
        <div className="pt-10 grid grid-cols-3">
          <div className="col-span-3">
            <BackHeading to="/tutor/classes" title="View Class" />
          </div>
          <SummaryCard
            icon="/assets/icons/presentation.svg"
            label="Class Name"
            name={classSummary.group}
            strip={subjectInfo.name}
            info={`Form: ${classSummary.form} | Total Students: ${classSummary.totalStudents}`}
          />
        </div>

        <div className="w-full pt-10 grid grid-cols-3 gap-8">
          <div className="col-span-3">
            <ListToolbar title="Topic Lists" count={`${classTopics.length} Topic`} />
          </div>
          <div className="col-span-3">
            <DataTable columns={columns}>
              {classTopics.map((item) => (
                <Row key={item.id}>
                  <Cell>{item.id}</Cell>
                  <Cell>{item.topic}</Cell>
                  <Cell><EditableValue value={item.replayDate} to="/tutor/upload-replay" label="Edit replay video" /></Cell>
                  <Cell><EditableValue value={item.notesDate} to="/tutor/upload-notes/edit" label="Edit notes" /></Cell>
                  <Cell><EditableValue value={item.quizDate} to="/tutor/create-quiz/edit" label="Edit quiz" /></Cell>
                  <Cell>{item.liveUrl}</Cell>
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
