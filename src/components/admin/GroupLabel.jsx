// Group name with the form shown underneath in muted text.
export default function GroupLabel({ group, form }) {
  return (
    <>
      <span className="whitespace-nowrap">{group}</span>
      <p className="text-[#8a8a8a] whitespace-nowrap">{form}</p>
    </>
  )
}
