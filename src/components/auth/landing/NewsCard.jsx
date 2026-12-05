export default function NewsCard({ title, date, text, hue }) {
  return (
    <article className="w-full h-full overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800">
      <img
        src="/assets/images/news-card-example.svg"
        alt=""
        className="w-full aspect-[4/3] object-cover object-center"
        style={{ filter: `hue-rotate(${hue}deg)` }}
      />
      <div className="p-4 space-y-1">
        <p className="text-xs text-zinc-500">{date}</p>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="text-sm text-zinc-400">{text}</p>
      </div>
    </article>
  )
}
