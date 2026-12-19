export default function SummaryCards({ businesses }) {
  const totalReviews = businesses.reduce((sum, b) => sum + b.reviews, 0)
  const avgRating = totalReviews
    ? businesses.reduce((sum, b) => sum + b.rating * b.reviews, 0) / totalReviews
    : 0
  const avgResponse = businesses.length
    ? Math.round(businesses.reduce((sum, b) => sum + b.responseRate, 0) / businesses.length)
    : 0

  const stats = [
    { label: 'Average rating', value: avgRating.toFixed(2), suffix: '/ 5' },
    { label: 'Total reviews', value: totalReviews.toLocaleString('en-IN') },
    { label: 'Businesses listed', value: businesses.length },
    { label: 'Owner response rate', value: `${avgResponse}%` },
  ]

  return (
    <section aria-label="Summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-5">
          <p className="text-sm font-medium text-muted">{s.label}</p>
          <p className="text-3xl font-extrabold tabular-nums">
            {s.value}
            {s.suffix && <span className="ml-1 text-base font-semibold text-muted">{s.suffix}</span>}
          </p>
        </div>
      ))}
    </section>
  )
}
