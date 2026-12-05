import { Link } from 'react-router-dom'
import SectionHeading from './SectionHeading.jsx'
import { manageActions } from '@/data/tutor.js'

export default function ManageClassPanel() {
  return (
    <section>
      <SectionHeading icon="/assets/icons/calendar.svg" title="Manage Class" hint="Choose an action to begin" />
      <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10 bg-gray-990 rounded-[21px] p-8">
        {manageActions.map((action) => (
          <div key={action.key} className="col-span-12 lg:col-span-4">
            <Link to={action.to} className="h-full bg-gray-700 hover:bg-[#2f2f2f] transition rounded-[21px] p-5 flex flex-col items-center gap-5 shadow-1">
              <div className="bg-gray-50 rounded-full w-[92px] h-[92px] flex items-center justify-center">
                <img src={action.icon} alt="" className="size-10 text-black" />
              </div>
              <span className="text-white">{action.label}</span>
            </Link>
          </div>
        ))}
        <div className="col-span-12">
          <Link
            to="/tutor/classes"
            className="block bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full cursor-pointer"
          >
            <span className="text-black text-[16px] font-semibold">View All Classes</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
