import { useParams, useSearchParams } from 'react-router-dom'
import { isStatus, STATUS_LABELS } from '../types'
import SearchBar from '../components/SearchBar'

// Shared by "/" (all items) and "/list/:status" (filtered). The status route
// param and the ?q= search param both come from the URL.
export default function CatalogPage() {
  const { status } = useParams()
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''

  const heading =
    status && isStatus(status) ? STATUS_LABELS[status] : 'All Games'

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight">{heading}</h1>
        <div className="sm:w-72">
          <SearchBar />
        </div>
      </div>

      <p className="rounded-lg border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        The catalog list connects to json-server in the next step. Live filter:{' '}
        <code className="font-mono">{status ?? 'all'}</code> · search query:{' '}
        <code className="font-mono">{q || '—'}</code>
      </p>
    </section>
  )
}
