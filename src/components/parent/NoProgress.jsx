export default function NoProgress() {
  return (
    <div className="w-full lg:col-span-3 flex flex-col justify-center items-center space-y-5 text-center py-20 md:py-32">
      <img src="/assets/images/no-progress.svg" alt="" className="w-full max-w-xs mx-auto" />
      <div>
        <h2>No Progress Shown</h2>
        <p className="text-sm text-zinc-500">Please Select Children To View The Progress</p>
      </div>
    </div>
  )
}
