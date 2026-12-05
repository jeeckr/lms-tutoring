import { Link } from 'react-router-dom'
import { subscriptionInfo, subscriptionStatusStyles } from '@/data/student.js'

function Detail({ label, value }) {
  return (
    <div className="flex flex-col">
      <span className="text-gray-275 text-[12px]">{label}</span>
      <span className="text-white text-[15px]">{value}</span>
    </div>
  )
}

// "Subscription Info" tab of the student log: one card per plan.
export default function SubscriptionInfoPanel() {
  return (
    <div className="my-10 flex flex-col gap-5">
      {subscriptionInfo.map((item) => (
        <div key={item.id} className="bg-gray-975 rounded-[21px] p-6 lg:px-10">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex flex-col">
              <span className="text-white font-bold">{item.subject}</span>
              <span className="text-gray-75 text-[12px]">{item.tutor}</span>
            </div>
            <span className={`w-[130px] shrink-0 inline-flex items-center justify-center px-2 py-2 font-medium rounded-full ${subscriptionStatusStyles[item.status]}`}>
              {item.status}
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <Detail label="Plan" value={item.plan} />
            <Detail label="Classes" value={item.classes} />
            <Detail label={item.status === 'Paused' ? 'Paused since' : 'Renews on'} value={item.renews} />
            <Detail label="Price / month" value={item.price} />
          </div>
        </div>
      ))}
      <div className="flex justify-center mt-5">
        <Link
          to="/student/enrolment"
          className="bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full sm:w-[60%] lg:w-[40%] cursor-pointer"
        >
          <span className="text-black text-[16px] font-semibold">Manage Subscription</span>
        </Link>
      </div>
    </div>
  )
}
