import BackHeading from './BackHeading.jsx'
import SubjectBanner from './SubjectBanner.jsx'

// Grid cell inside a form screen: "full" spans the row, "half" is two columns on large screens.
export function FormCol({ span = 'full', children }) {
  return <div className={span === 'half' ? 'col-span-12 lg:col-span-6' : 'col-span-12'}>{children}</div>
}

// Back heading, subject cover on the left and the form fields (12 col grid) on the right.
export default function FormScreen({ backTo, title, children }) {
  return (
    <div className="divide-y divide-zinc-700">
      <div className="w-full py-10">
        <BackHeading to={backTo} title={title} />
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-2">
            <SubjectBanner />
          </div>
          <div className="col-span-12 lg:col-span-10">
            <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
