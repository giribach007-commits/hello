import { Star } from 'lucide-react'

export default function BusinessTable({ businesses }) {
  const sorted = [...businesses].sort((a, b) => b.rating - a.rating)

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 lg:col-span-2">
      <h2 className="text-lg font-bold">Businesses by rating</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-muted">
              <th scope="col" className="py-2 pr-4 font-semibold">Business</th>
              <th scope="col" className="py-2 pr-4 font-semibold">Town</th>
              <th scope="col" className="py-2 pr-4 font-semibold">Rating</th>
              <th scope="col" className="py-2 pr-4 text-right font-semibold">Reviews</th>
              <th scope="col" className="py-2 text-right font-semibold">Response</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((b) => (
              <tr key={b.id} className="border-b border-border last:border-0">
                <td className="py-3 pr-4">
                  <p className="font-semibold">{b.name}</p>
                  <p className="text-muted">{b.category}</p>
                </td>
                <td className="py-3 pr-4">{b.town}</td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-1 font-semibold tabular-nums">
                    <Star className="size-4 fill-accent text-accent" aria-hidden="true" />
                    {b.rating.toFixed(1)}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right tabular-nums">{b.reviews}</td>
                <td className={`py-3 text-right font-semibold tabular-nums ${b.responseRate < 60 ? 'text-accent' : 'text-primary'}`}>
                  {b.responseRate}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
