import Button from '@/components/ui/Button.jsx'

const USER_TYPES = [
  { key: 'students', label: 'Students', image: 'student-illustration' },
  { key: 'parents', label: 'Parents', image: 'parent-illustration' },
  { key: 'tutors', label: 'Tutors', image: 'tutor-illustration' },
]

// Dashboard card with the number of students, parents and tutors.
export default function TotalUsersCard({ stats, moreTo }) {
  return (
    <div className="rounded-[21px] border border-white h-full">
      <div className="rounded-t-[21px] bg-[#2C2C2C] p-5 flex flex-col lg:flex-row items-center justify-between">
        <h6>Total User</h6>
        <Button to={moreTo} className="w-full lg:w-[150px]">
          View More
        </Button>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2 px-2 sm:px-5">
          {USER_TYPES.map(({ key, label, image }) => (
            <div key={key} className="p-4 flex flex-col lg:flex-row items-center gap-3">
              <img src={`/assets/images/illustrations/${image}.svg`} className="object-contain" alt="" />
              <div>
                <p className="text-gray-200 text-sm">{label}</p>
                <p className="text-[#EAEAEA] text-lg">{stats[key]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
