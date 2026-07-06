import type { ChangeEvent } from 'react'
import { useSearchParams } from 'react-router-dom'

// The search box is URL-driven: the query lives in ?q=... so a refresh
// restores it and the URL is shareable. Other params (e.g. ?owner=) are
// preserved on every keystroke.
export default function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set('q', value)
        else next.delete('q')
        return next
      },
      { replace: true }, // don't push a history entry per keystroke
    )
  }

  return (
    <div className="relative">
      <span
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      >
        🔍
      </span>
      <input
        type="search"
        value={q}
        onChange={handleChange}
        placeholder="Search by title…"
        aria-label="Search games by title"
        className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-violet-900"
      />
    </div>
  )
}
