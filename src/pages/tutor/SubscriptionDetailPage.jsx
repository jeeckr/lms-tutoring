import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import BackHeading from '@/components/tutor/BackHeading.jsx'
import SummaryCard from '@/components/tutor/SummaryCard.jsx'
import ListToolbar from '@/components/tutor/ListToolbar.jsx'
import DataTable, { Cell, Row } from '@/components/tutor/DataTable.jsx'
import { getStudent, getSubscriptionHistory, subjectInfo, tutorHome } from '@/data/tutor.js'

const columns = ['No', 'Plan', 'Start Date', 'End Date', 'Payment Method']

export default function SubscriptionDetailPage() {
  const { studentId } = useParams()
  const student = getStudent(studentId)
  const history = useMemo(() => getSubscriptionHistory(student.id), [student.id])

  return (
    <TutorLayout
      current="View Student Subscription"
      trail={[
        { label: 'Home', to: tutorHome },
        { label: 'Students Subscription', to: '/tutor/student-subscription' },
      ]}
    >
      <div className="space-y-10 pb-10">
        <div className="pt-10 grid grid-cols-3">
          <div className="col-span-3">
            <BackHeading to="/tutor/student-subscription" title="View Student Subscription" />
          </div>
          <SummaryCard
            icon="/assets/icons/student-black.svg"
            label="Student Name"
            name={student.name}
            strip={subjectInfo.name}
            info={`Form: ${student.form} | Class Group: ${student.group}`}
          />
        </div>

        <div className="w-full pt-10 grid grid-cols-3 gap-8">
          <div className="col-span-3 lg:col-span-2">
            <ListToolbar title="Subscription History" count={`${history.length} Subscription`} />
          </div>
          <div className="col-span-3 lg:col-span-2">
            <DataTable columns={columns}>
              {history.map((item) => (
                <Row key={item.id}>
                  <Cell>{item.id}</Cell>
                  <Cell>{item.plan}</Cell>
                  <Cell>{item.startDate}</Cell>
                  <Cell>{item.endDate}</Cell>
                  <Cell>{item.payment}</Cell>
                </Row>
              ))}
            </DataTable>
          </div>
        </div>
      </div>
    </TutorLayout>
  )
}
