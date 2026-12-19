import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SummaryCards from './components/SummaryCards.jsx'
import TrendChart from './components/TrendChart.jsx'
import StarBreakdown from './components/StarBreakdown.jsx'
import BusinessTable from './components/BusinessTable.jsx'
import RecentReviews from './components/RecentReviews.jsx'
import { businesses, monthlyTrend, recentReviews, starDistribution } from './data/reviews.js'

export default function App() {
  const [town, setTown] = useState('All')

  const filtered = useMemo(
    () => ({
      businesses: businesses.filter((b) => town === 'All' || b.town === town),
      reviews: recentReviews.filter((r) => town === 'All' || r.town === town),
      stars:
        town === 'All'
          ? starDistribution.Shadnagar.map((s, i) => ({
              stars: s.stars,
              count: s.count + starDistribution.Nagarkurnool[i].count,
            }))
          : starDistribution[town],
    }),
    [town],
  )

  return (
    <div className="min-h-screen">
      <Header town={town} onTownChange={setTown} />
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
        <SummaryCards businesses={filtered.businesses} />
        <div className="grid gap-6 lg:grid-cols-3">
          <TrendChart data={monthlyTrend} town={town} />
          <StarBreakdown data={filtered.stars} />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <BusinessTable businesses={filtered.businesses} />
          <RecentReviews reviews={filtered.reviews} />
        </div>
      </main>
    </div>
  )
}
