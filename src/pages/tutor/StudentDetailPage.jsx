import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import TutorLayout from '@/components/tutor/TutorLayout.jsx'
import BackHeading from '@/components/tutor/BackHeading.jsx'
import SummaryCard from '@/components/tutor/SummaryCard.jsx'
import ListToolbar from '@/components/tutor/ListToolbar.jsx'
import DataTable, { Cell, Row, Truncate } from '@/components/tutor/DataTable.jsx'
import { EditableValue } from '@/components/tutor/TableAction.jsx'
import useSearchPagination from '@/components/tutor/useSearchPagination.js'
import { getStudent, getStudentOverview, getStudentScores, subjectInfo, tutorHome } from '@/data/tutor.js'

const columns = ['No', 'Topic', 'Quiz Scores', 'Attendance', 'Replay Views', 'Notes Remarks']

function SessionCells({ session, remarksTo }) {
  return (
    <>
      <Cell>{session.quiz}</Cell>
      <Cell>
        <span className={session.attendance === 'Attend' ? 'text-green-100' : 'text-red-100'}>{session.attendance}</span>
      </Cell>
      <Cell>{session.replay}</Cell>
      <Cell><EditableValue value={session.remarks} to={remarksTo} label="Edit remarks" /></Cell>
    </>
  )
}

function Overview({ stats }) {
  return (
    <div className="col-span-3 lg:col-span-1">
      <h6 className="text-[20px] text-gray-75 font-semibold mb-8">Overview</h6>
      <div className="flex flex-col gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-5">
            <span className="text-gray-200">{stat.label}</span>
            <div className="flex items-center gap-8">
              <img src={stat.icon} alt="" className={stat.iconClass} />
              <span className="text-gray-50 text-[30px]">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function StudentDetailPage() {
  const { studentId } = useParams()
  const student = getStudent(studentId)
  const scores = useMemo(() => getStudentScores(student.id), [student.id])
  const list = useSearchPagination(scores, scores.length)

  return (
    <TutorLayout
      current="View"
      trail={[
        { label: 'Home', to: tutorHome },
        { label: 'Students Performance', to: '/tutor/student-performance' },
      ]}
    >
      <div className="space-y-10 pb-10">
        <div className="pt-10 grid grid-cols-3 gap-10">
          <div className="col-span-3 lg:col-span-2 lg:border-r border-white/10 lg:pr-10">
            <BackHeading to="/tutor/student-performance" title="View Student" />
            <SummaryCard
              className=""
              icon="/assets/icons/student-black.svg"
              label="Student Name"
              name={student.name}
              strip={subjectInfo.name}
              info={`Form: ${student.form} | Class Group: ${student.group}`}
            />

            <div className="w-full pt-10 grid grid-cols-3 gap-8">
              <div className="col-span-3">
                <ListToolbar title="Score Lists" count={`${list.total} topics`} search={list.search} onSearch={list.onSearch} />
              </div>
              <div className="col-span-3">
                <DataTable columns={columns}>
                  {list.visible.map((item, index) =>
                    item.sessions.map((session, sessionIndex) => (
                      <Row key={`${item.id}-${sessionIndex}`} className={sessionIndex > 0 ? 'bg-[#141414]' : undefined}>
                        {sessionIndex === 0 && (
                          <>
                            <Cell rowSpan={item.sessions.length}>{index + 1}</Cell>
                            <Cell rowSpan={item.sessions.length}><Truncate className="max-w-[14rem]">{item.topic}</Truncate></Cell>
                          </>
                        )}
                        <SessionCells session={session} remarksTo="#" />
                      </Row>
                    )),
                  )}
                </DataTable>
              </div>
            </div>
          </div>
          <Overview stats={getStudentOverview(student.id)} />
        </div>
      </div>
    </TutorLayout>
  )
}
