import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  useItem,
  useUpdateNote,
  useUpdateRating,
  useUpdateStatus,
} from '../hooks/useItems'
import { STATUSES, STATUS_LABELS, type Status } from '../types'
import StatusBadge from '../components/StatusBadge'
import RatingStars from '../components/RatingStars'
import StateMessage from '../components/StateMessage'
import Spinner from '../components/Spinner'
import MoreLikeThis from '../components/MoreLikeThis'

const backLink = (
  <Link
    to="/"
    className="text-sm font-medium text-violet-600 hover:underline dark:text-violet-400"
  >
    ← Back to catalog
  </Link>
)

export default function DetailPage() {
  // useParams always returns strings — convert to a number for the id.
  const { id } = useParams()
  const itemId = Number(id)

  const { data: item, isLoading, isError, error } = useItem(itemId)

  const statusMutation = useUpdateStatus(itemId)
  const ratingMutation = useUpdateRating(itemId)
  const noteMutation = useUpdateNote(itemId)

  // Local draft for the note textarea, seeded from the loaded item.
  const [noteDraft, setNoteDraft] = useState('')
  useEffect(() => {
    setNoteDraft(item?.note ?? '')
  }, [item?.id, item?.note])

  if (isLoading) return <Spinner label="Loading game…" />

  if (isError) {
    return (
      <div className="space-y-4">
        {backLink}
        <StateMessage
          tone="error"
          icon="⚠️"
          title="Couldn’t load this game"
          detail={
            error instanceof Error
              ? `${error.message}. Is json-server running on :3001?`
              : 'Unknown error.'
          }
        />
      </div>
    )
  }

  // data resolved to null (bad / missing id) — show a friendly not-found.
  if (!item) {
    return (
      <div className="space-y-4">
        {backLink}
        <StateMessage
          icon="🔍"
          title="Game not found"
          detail={`No game with id ${id} lives on the shelf.`}
        />
      </div>
    )
  }

  const noteDirty = (item.note ?? '') !== noteDraft

  return (
    <article className="space-y-6">
      {backLink}

      <header className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{item.title}</h1>
            <p className="mt-1 text-slate-500 dark:text-slate-400">
              {item.creator} · {item.year} ·{' '}
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {item.genre}
              </span>
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <StatusBadge status={item.status} />
            <RatingStars rating={item.rating} />
          </div>
        </div>
      </header>

      {/* Status control — mutation #1 */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Status</h2>
          {statusMutation.isPending && (
            <span className="text-xs text-slate-400">Saving…</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s: Status) => {
            const active = s === item.status
            return (
              <button
                key={s}
                type="button"
                disabled={statusMutation.isPending}
                onClick={() => statusMutation.mutate(s)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-50 ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {STATUS_LABELS[s]}
              </button>
            )
          })}
        </div>
      </section>

      {/* Rating control — mutation #2 */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Rating</h2>
          {ratingMutation.isPending && (
            <span className="text-xs text-slate-400">Saving…</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => {
            const filled = item.rating !== null && n <= item.rating
            return (
              <button
                key={n}
                type="button"
                aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
                disabled={ratingMutation.isPending}
                onClick={() => ratingMutation.mutate(n)}
                className={`text-2xl leading-none transition-transform hover:scale-110 disabled:opacity-50 ${
                  filled ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600'
                }`}
              >
                ★
              </button>
            )
          })}
          <button
            type="button"
            disabled={ratingMutation.isPending || item.rating === null}
            onClick={() => ratingMutation.mutate(null)}
            className="ml-3 text-sm text-slate-500 hover:text-slate-700 disabled:opacity-40 dark:text-slate-400 dark:hover:text-slate-200"
          >
            Clear
          </button>
        </div>
      </section>

      {/* Note control — mutation #3 */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Note</h2>
          {noteMutation.isPending && (
            <span className="text-xs text-slate-400">Saving…</span>
          )}
        </div>
        <textarea
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          rows={3}
          placeholder="Add a note about this game…"
          className="w-full resize-y rounded-lg border border-slate-300 bg-white p-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-violet-900"
        />
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            disabled={!noteDirty || noteMutation.isPending}
            onClick={() => noteMutation.mutate(noteDraft)}
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-700 disabled:opacity-40"
          >
            Save note
          </button>
          {noteDirty && (
            <span className="text-xs text-slate-400">Unsaved changes</span>
          )}
        </div>
      </section>

      <MoreLikeThis item={item} />
    </article>
  )
}
