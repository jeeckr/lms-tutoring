// Five stars, `value` of them filled.
export default function StarRating({ value, size }) {
  return (
    <div className="flex items-center mt-2" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <img
          key={i}
          src={i < value ? '/assets/icons/star.svg' : '/assets/icons/star-outline.svg'}
          alt=""
          className={size}
        />
      ))}
    </div>
  )
}
