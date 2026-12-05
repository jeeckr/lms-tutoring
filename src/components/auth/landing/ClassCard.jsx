export default function ClassCard({ subject, title, image, tutor }) {
  return (
    <div className="relative w-full aspect-[375/465] overflow-hidden rounded-md bg-zinc-900">
      <img src={image} alt={`${subject}: ${title}`} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center px-3 pb-4 pt-12 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
        <h2 className="text-lg uppercase font-semibold font-bebas">{subject}</h2>
        <h3 className="text-2xl uppercase font-bold font-bebas leading-tight">{title}</h3>
        <p className="text-xs text-zinc-300 mt-1">{tutor}</p>
      </div>
    </div>
  )
}
