import { MapPin } from 'lucide-react'
import { towns } from '../data/reviews.js'

export default function Header({ town, onTownChange }) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Servnear.com</p>
          <h1 className="text-2xl font-extrabold text-balance md:text-3xl">Review Analytics</h1>
          <p className="flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4" aria-hidden="true" />
            Shadnagar &amp; Nagarkurnool, Telangana
          </p>
        </div>
        <div role="group" aria-label="Filter by town" className="flex gap-1 rounded-lg bg-background p-1">
          {towns.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onTownChange(t)}
              aria-pressed={town === t}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                town === t ? 'bg-primary text-surface' : 'text-muted hover:text-foreground'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
