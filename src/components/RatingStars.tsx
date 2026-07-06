// Read-only star display used on cards and the detail header.
export default function RatingStars({ rating }: { rating: number | null }) {
  if (rating === null) {
    return <span className="text-xs text-slate-400">Unrated</span>
  }
  return (
    <span
      className="text-sm text-amber-500"
      aria-label={`Rated ${rating} out of 5`}
    >
      {'★'.repeat(rating)}
      <span className="text-slate-300 dark:text-slate-600">
        {'★'.repeat(5 - rating)}
      </span>
    </span>
  )
}
