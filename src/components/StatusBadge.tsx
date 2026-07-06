import type { Status } from '../types'
import { STATUS_LABELS } from '../types'

const styles: Record<Status, string> = {
  want: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300',
  active: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  done: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  dropped: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
}

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}
