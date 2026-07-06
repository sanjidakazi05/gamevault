import { Link } from 'react-router-dom'
import type { Item } from '../types'
import StatusBadge from './StatusBadge'
import RatingStars from './RatingStars'
import { densityTokens, useUiStore } from '../store/uiStore'

export default function ItemCard({ item }: { item: Item }) {
  // Reads density straight from the store — no prop drilling from the page.
  const density = useUiStore((s) => s.density)

  return (
    <Link
      to={`/items/${item.id}`}
      className={`group flex flex-col rounded-xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-700 ${densityTokens[density].cardPad}`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold leading-tight group-hover:text-violet-600 dark:group-hover:text-violet-400">
          {item.title}
        </h3>
        <StatusBadge status={item.status} />
      </div>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {item.creator} · {item.year}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {item.genre}
        </span>
        <RatingStars rating={item.rating} />
      </div>
    </Link>
  )
}
