import Button from '@/components/ui/Button.jsx'
import DataTable from './DataTable.jsx'

const COLUMNS = [
  { header: 'No', render: (_row, i) => i + 1 },
  { header: 'Group Class', key: 'group' },
  { header: 'Form', key: 'form' },
  { header: 'Tutor Name', key: 'tutor' },
  { header: 'Subject', key: 'subject' },
  { header: 'Time', key: 'time' },
  { header: 'Students', key: 'students' },
  { header: 'Live URL', render: (row) => <span className="text-green-100">{row.liveUrl}</span> },
]

export default function UpcomingClassesTable({ classes, date, moreTo }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
        <div>
          <h6 className="text-gray-100 font-[600]">Upcoming Classes Today</h6>
          <p className="text-sm text-gray-200">Date: {date}</p>
        </div>
        <Button to={moreTo} className="w-full lg:w-[150px]">
          View More
        </Button>
      </div>
      <DataTable columns={COLUMNS} rows={classes} />
    </div>
  )
}
