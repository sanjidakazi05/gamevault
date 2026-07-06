import { Link } from 'react-router-dom'
import type { Item } from '../types'
import { useItemsByGenre } from '../hooks/useItems'
import StatusBadge from './StatusBadge'

// Stretch (+5): a dependent query. It only runs once the parent item has
// loaded and passed down its genre (see useItemsByGenre's enabled: !!genre).
export default function MoreLikeThis({ item }: { item: Item }) {
  const { data, isLoading, isError } = useItemsByGenre(item.genre)

  const related = (data ?? []).filter((g) => g.id !== item.id).slice(0, 4)

  // Non-critical panel — stay quiet if it errors or there's nothing related.
  if (isError) return null
  if (!isLoading && related.length === 0) return null

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 font-semibold">More {item.genre}</h2>
      {isLoading ? (
        <p className="text-sm text-slate-400">Finding related games…</p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {related.map((g) => (
            <li key={g.id}>
              <Link
                to={`/items/${g.id}`}
                className="flex items-center justify-between gap-3 py-2 text-sm hover:text-violet-600 dark:hover:text-violet-400"
              >
                <span className="font-medium">{g.title}</span>
                <span className="flex items-center gap-2 text-slate-400">
                  <span className="hidden sm:inline">{g.creator}</span>
                  <StatusBadge status={g.status} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
