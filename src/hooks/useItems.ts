import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchItem, fetchItems, patchItem } from '../lib/api'
import type { Status } from '../types'

// Shared key for the list resource. Keeping it in one place means every
// mutation invalidates the exact same key the queries read from.
export const itemsKey = ['items'] as const

// --- Queries ---------------------------------------------------------------

// The full catalog. queryKey: ["items"].
export function useItems() {
  return useQuery({
    queryKey: itemsKey,
    queryFn: fetchItems,
  })
}

// A single item. queryKey: ["items", id] — the id is part of the key so each
// detail page caches on its own, and invalidating ["items"] refetches the
// list AND every detail query (prefix match).
export function useItem(id: number) {
  return useQuery({
    queryKey: ['items', id],
    queryFn: () => fetchItem(id),
    enabled: Number.isFinite(id), // skip the request for a NaN (bad) id
  })
}

// --- Mutations -------------------------------------------------------------
// Three separate mutations — status, note, rating — each PATCHes the item and
// on success invalidates ["items"] so the list (and this detail) refetch.

export function useUpdateStatus(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (status: Status) => patchItem(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: itemsKey })
    },
  })
}

export function useUpdateNote(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    // Empty note collapses back to null to match the schema.
    mutationFn: (note: string) =>
      patchItem(id, { note: note.trim() ? note.trim() : null }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: itemsKey })
    },
  })
}

export function useUpdateRating(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (rating: number | null) => patchItem(id, { rating }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: itemsKey })
    },
  })
}
