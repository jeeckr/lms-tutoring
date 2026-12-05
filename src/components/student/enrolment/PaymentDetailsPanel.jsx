import { Link } from 'react-router-dom'

// Right-hand cart of the class picker: chosen groups, running total and the Continue action.
export default function PaymentDetailsPanel({ groups, total, onRemove, continueState }) {
  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="flex items-center justify-between gap-3 mb-6">
        <h6 className="text-[20px] text-gray-75 font-semibold">Payment Details</h6>
        <span className="text-gray-75">18 Jun | Mon</span>
      </div>
      <div className="flex items-center justify-between gap-3 border-b border-white mb-6 pb-5">
        <span className="text-[#868484]">Subject Details</span>
        <span className="text-[#868484]">Classes: {groups.length}</span>
      </div>
      {groups.length > 0 && (
        <>
          <div className="flex flex-col gap-5 mb-3">
            {groups.map((group) => (
              <div key={group.id} className="flex justify-between border-b border-[#1F1F1F] pb-3">
                <div className="flex flex-col text-gray-75">
                  <h6 className="text-[36px]">{group.tutor}</h6>
                  <span className="mb-4">{group.name}</span>
                  <span>{group.slot}</span>
                </div>
                <div className="flex flex-col items-end gap-3 text-gray-75">
                  <button
                    type="button"
                    onClick={() => onRemove(group.id)}
                    aria-label={`Change ${group.name}`}
                    className="bg-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
                  >
                    <img src="/assets/icons/pencil.svg" alt="" className="size-3" />
                  </button>
                  <span>{group.price}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between bg-black rounded-[21px] text-gray-75 px-5 py-7 mb-5">
            <span>Total</span>
            <span>{total}</span>
          </div>
          <Link
            to="/student/enrolment/timetable"
            state={continueState}
            className="block bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-5 py-3 w-full cursor-pointer"
          >
            <span className="text-black text-[16px] font-semibold">Continue</span>
          </Link>
        </>
      )}
    </div>
  )
}
