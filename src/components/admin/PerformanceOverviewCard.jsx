import Button from '@/components/ui/Button.jsx'
import DonutProgress from './DonutProgress.jsx'

const LEGEND = [
  { icon: 'quiz-1', label: 'Avg Quiz Score' },
  { icon: 'book-1', label: 'Subjects under 60%' },
  { icon: 'graduation-1', label: 'Students low attendance' },
]

export default function PerformanceOverviewCard({ overview, allTo }) {
  return (
    <div className="lg:col-span-8">
      <h3 className="text-base font-semibold mb-4">Students Performance Overview</h3>
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center justify-center">
            <DonutProgress value={overview.avgQuizScore} />
          </div>
          <div className="text-center">
            <p className="text-5xl font-semibold leading-none">{overview.subjectsUnder60}</p>
          </div>
          <div className="space-y-4 w-full">
            {overview.lowAttendanceBySubject.map((subject) => (
              <div key={subject.name}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <p className="text-white/80">{subject.name}</p>
                  <p className="font-semibold">{subject.count}</p>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${subject.barClass}`} style={{ width: `${subject.width}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-white/80">
          {LEGEND.map(({ icon, label }) => (
            <div key={label} className="flex items-center lg:justify-center gap-2">
              <img src={`/assets/icons/${icon}.svg`} alt="" />
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Button to={allTo} className="w-full">
            View All
          </Button>
        </div>
      </div>
    </div>
  )
}
