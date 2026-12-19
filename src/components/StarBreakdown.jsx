import { Star } from 'lucide-react'

export default function StarBreakdown({ data }) {
  const total = data.reduce((sum, d) => sum + d.count, 0)

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold">Rating breakdown</h2>
        <p className="text-sm text-muted">{total.toLocaleString('en-IN')} ratings</p>
      </div>
      <ul className="flex flex-col gap-3">
        {data.map((d) => {
          const pct = total ? Math.round((d.count / total) * 100) : 0
          return (
            <li key={d.stars} className="flex items-center gap-3 text-sm">
              <span className="flex w-10 items-center gap-1 font-semibold">
                {d.stars}
                <Star className="size-4 fill-accent text-accent" aria-hidden="true" />
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-primary-soft">
                <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-10 text-right tabular-nums text-muted">{pct}%</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
