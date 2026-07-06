import { useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useItems } from '../hooks/useItems'
import { isStatus, STATUS_LABELS } from '../types'
import SearchBar from '../components/SearchBar'
import ItemCard from '../components/ItemCard'
import StateMessage from '../components/StateMessage'
import OwnerFilter from '../components/OwnerFilter'
import { densityTokens, useUiStore } from '../store/uiStore'
import { isOwner, ownerForItem } from '../lib/owners'

const gridCols = 'grid sm:grid-cols-2 lg:grid-cols-3'

function CatalogSkeleton({ gap }: { gap: string }) {
  return (
    <div className={`${gridCols} ${gap}`} aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-28 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
        />
      ))}
    </div>
  )
}

// Shared by "/" (all items) and "/list/:status" (filtered). Both the status
// route param and the ?q= search param come from the URL.
export default function CatalogPage() {
  const { status } = useParams()
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const owner = searchParams.get('owner') ?? ''

  const { data, isLoading, isError, error } = useItems()

  const density = useUiStore((s) => s.density)
  const gap = densityTokens[density].gridGap

  // A /list/:status with an unknown status is a dead end, not a filter.
  const unknownList = status !== undefined && !isStatus(status)

  const heading = unknownList
    ? 'Unknown list'
    : status && isStatus(status)
      ? STATUS_LABELS[status]
      : 'All Games'

  // Guard: only touch `data` once it exists. Filtering yields an array, so the
  // render path never does data.length on an undefined value.
  const visible = useMemo(() => {
    if (!data) return []
    const query = q.trim().toLowerCase()
    return data.filter((item) => {
      const statusOk = !status || item.status === status
      const queryOk = !query || item.title.toLowerCase().includes(query)
      const ownerOk =
        !owner || (isOwner(owner) && ownerForItem(item.id) === owner)
      return statusOk && queryOk && ownerOk
    })
  }, [data, status, q, owner])

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{heading}</h1>
          {!unknownList && !isLoading && !isError && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {visible.length} {visible.length === 1 ? 'game' : 'games'}
              {q && ` matching “${q}”`}
              {owner && isOwner(owner) && ` on ${owner}’s shelf`}
            </p>
          )}
        </div>
        <div className="sm:w-72">
          <SearchBar />
        </div>
      </div>

      <OwnerFilter />

      {unknownList ? (
        <StateMessage
          icon="🤔"
          title={`“${status}” isn’t a status`}
          detail="Try Want to Play, Playing, Finished, or Dropped."
        />
      ) : isLoading ? (
        <CatalogSkeleton gap={gap} />
      ) : isError ? (
        <StateMessage
          tone="error"
          icon="⚠️"
          title="Couldn’t load your catalog"
          detail={
            error instanceof Error
              ? `${error.message}. Is json-server running on :3001?`
              : 'Unknown error.'
          }
        />
      ) : visible.length === 0 ? (
        <StateMessage
          icon="🎯"
          title="No games match"
          detail={
            q
              ? `Nothing titled “${q}” in this list.`
              : 'This shelf is empty for now.'
          }
        />
      ) : (
        <div className={`${gridCols} ${gap}`}>
          {visible.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}
