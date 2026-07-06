import type { Item } from '../types'

// Single source of truth for the json-server base URL. Every request goes
// through here, so there are no hardcoded URLs scattered across the app.
export const API_URL = 'http://localhost:3001'

// Shared response guard: turn a non-2xx response into a thrown Error so
// TanStack Query surfaces it through `isError`.
async function toJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`Request failed (${res.status} ${res.statusText})`)
  }
  return (await res.json()) as T
}

// Load the full catalog.
export function fetchItems(): Promise<Item[]> {
  return fetch(`${API_URL}/items`).then((res) => toJson<Item[]>(res))
}

// Load one item by id. A missing id (json-server replies 404) resolves to
// `null` instead of throwing, so the detail page can show a "Not found"
// message rather than a generic error.
export async function fetchItem(id: number): Promise<Item | null> {
  const res = await fetch(`${API_URL}/items/${id}`)
  if (res.status === 404) return null
  return toJson<Item>(res)
}

// Fetch every item sharing a genre — used by the "More like this" panel.
export function fetchItemsByGenre(genre: string): Promise<Item[]> {
  const params = new URLSearchParams({ genre })
  return fetch(`${API_URL}/items?${params.toString()}`).then((res) =>
    toJson<Item[]>(res),
  )
}

// The only fields a user can change from the UI.
export type ItemPatch = Partial<Pick<Item, 'status' | 'note' | 'rating'>>

// Partial update of a single item.
export function patchItem(id: number, patch: ItemPatch): Promise<Item> {
  return fetch(`${API_URL}/items/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  }).then((res) => toJson<Item>(res))
}
