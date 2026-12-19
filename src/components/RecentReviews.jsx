import { Star } from 'lucide-react'

export default function RecentReviews({ reviews }) {
  return (
    <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5">
      <h2 className="text-lg font-bold">Recent reviews</h2>
      <ul className="flex flex-col divide-y divide-border">
        {reviews.map((r) => (
          <li key={r.id} className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">{r.business}</p>
              <span className="flex items-center gap-0.5" aria-label={`${r.stars} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    aria-hidden="true"
                    className={`size-3.5 ${i < r.stars ? 'fill-accent text-accent' : 'text-border'}`}
                  />
                ))}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-pretty">{r.text}</p>
            <p className="text-xs text-muted">
              {r.author} &middot; {r.date}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
