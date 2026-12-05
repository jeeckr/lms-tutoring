export default function EmptyClasses() {
  return (
    <div className="w-full h-full flex items-center justify-center py-20">
      <div className="flex flex-col items-center">
        <img src="/assets/images/no-class-displayed.svg" alt="" className="mb-10" />
        <h6 className="text-[15px] text-gray-100 font-semibold mb-1">No Classes Displayed</h6>
        <p className="text-[#939393] font-normal">Select A Subject To View And Manage Your Classes</p>
      </div>
    </div>
  )
}
