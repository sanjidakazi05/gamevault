import { useSearchParams } from 'react-router-dom'
import { OWNERS } from '../lib/owners'

const chipBase =
  'rounded-full px-2.5 py-1 text-xs font-medium capitalize transition-colors'

// URL-driven shelf switcher. Writes ?owner=... while preserving the current
// path and any ?q= search, so shelves are shareable and refresh-survive.
export default function OwnerFilter() {
  const [params, setParams] = useSearchParams()
  const current = params.get('owner') ?? ''

  function select(owner: string) {
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      if (owner) next.set('owner', owner)
      else next.delete('owner')
      return next
    })
  }

  function chip(active: boolean) {
    return active
      ? `${chipBase} bg-violet-600 text-white`
      : `${chipBase} bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700`
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-xs text-slate-400">Shelf:</span>
      <button
        type="button"
        onClick={() => select('')}
        className={chip(!current)}
      >
        Everyone
      </button>
      {OWNERS.map((owner) => (
        <button
          key={owner}
          type="button"
          onClick={() => select(owner)}
          className={chip(current === owner)}
        >
          {owner}
        </button>
      ))}
    </div>
  )
}
