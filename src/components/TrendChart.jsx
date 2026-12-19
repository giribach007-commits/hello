import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const COLORS = { Shadnagar: '#0f5257', Nagarkurnool: '#e9a23b' }

export default function TrendChart({ data, town }) {
  const series = town === 'All' ? ['Shadnagar', 'Nagarkurnool'] : [town]

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 lg:col-span-2">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold">New reviews per month</h2>
        <p className="text-sm text-muted">Last 6 months</p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#dde3e1" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#5c6b69', fontSize: 13 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: '#5c6b69', fontSize: 13 }} />
            <Tooltip cursor={{ fill: '#e3eeee' }} contentStyle={{ borderRadius: 8, borderColor: '#dde3e1' }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />
            {series.map((s) => (
              <Bar key={s} dataKey={s} fill={COLORS[s]} radius={[4, 4, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
