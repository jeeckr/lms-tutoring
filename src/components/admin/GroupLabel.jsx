// Group name with the form shown underneath in muted text.
export default function GroupLabel({ group, form }) {
  return (
    <>
      <span>{group}</span>
      <p className="text-[#4E4B4B]">{form}</p>
    </>
  )
}
