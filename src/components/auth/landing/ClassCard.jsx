export default function ClassCard({ subject, title }) {
  return (
    <div className="relative w-full flex justify-center items-center">
      <img src="/assets/images/person-card-example.svg" alt={`${subject}: ${title}`} />
      <div className="w-full h-full absolute inset-0 flex flex-col justify-end items-center text-center">
        <h2 className="text-lg uppercase font-semibold font-bebas">{subject}</h2>
        <h3 className="text-2xl uppercase font-bold font-bebas">{title}</h3>
      </div>
    </div>
  )
}
