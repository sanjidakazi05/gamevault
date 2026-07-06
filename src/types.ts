// Domain types for GameVault. The shape mirrors the mandatory db.json schema
// so every screen reads items with one mental model.

export type Status = 'want' | 'active' | 'done' | 'dropped'

export interface Item {
  id: number
  title: string
  creator: string // the studio / developer
  year: number
  genre: string
  status: Status
  rating: number | null // null when unrated, otherwise an integer 1–5
  note: string | null
}

// The four status buckets, in the order we want them shown in the nav.
export const STATUSES: readonly Status[] = ['want', 'active', 'done', 'dropped']

// Human-friendly labels for the game-tracking theme.
export const STATUS_LABELS: Record<Status, string> = {
  want: 'Want to Play',
  active: 'Playing',
  done: 'Finished',
  dropped: 'Dropped',
}

// Narrows an untrusted route param (always a string) to a valid Status.
export function isStatus(value: string | undefined): value is Status {
  return (
    value === 'want' ||
    value === 'active' ||
    value === 'done' ||
    value === 'dropped'
  )
}
