import { enrolmentNotes, subscriptionIncludes } from '@/data/student.js'

// "Important notes" and "Your subscription includes" cards at the top of the class picker.
export default function EnrolmentIntro() {
  return (
    <div className="col-span-12 grid grid-cols-12 gap-y-10 lg:gap-x-10">
      <div className="col-span-12 lg:col-span-8">
        <div className="bg-gray-990 rounded-[21px] py-5 px-8">
          <div className="flex items-end mb-3">
            <h6 className="text-[15px] text-purple-100 font-bold">Important Notes</h6>
          </div>
          {enrolmentNotes.map((note, index) => (
            <div key={note.title} className={`flex flex-col ${index === 0 ? 'mb-3' : ''}`}>
              <span className="text-white font-bold">{note.title}</span>
              <p className="text-[#494949] text-[12px]">{note.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="col-span-12 lg:col-span-4">
        <div className="bg-gray-990 rounded-[21px] py-5 px-8 h-full">
          <h6 className="text-[15px] text-purple-100 font-bold mb-5">Your Subscription Includes:</h6>
          <div className="grid grid-cols-12 gap-5">
            {subscriptionIncludes.map((item) => (
              <div key={item.label} className="col-span-6 flex items-center gap-5">
                <img src={item.icon} alt="" className="size-5" />
                <span className="text-white text-[12px]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
