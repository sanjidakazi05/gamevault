import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchItem, fetchItems, fetchItemsByGenre, patchItem } from '../lib/api'
import type { Item, Status } from '../types'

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

// Stretch (+5): optimistic status change. The UI updates instantly from
// onMutate; if the request fails we roll both caches back to the snapshot.
export function useUpdateStatus(id: number) {
  const queryClient = useQueryClient()
  const detailKey = ['items', id] as const

  return useMutation({
    mutationFn: (status: Status) => patchItem(id, { status }),
    onMutate: async (status) => {
      // Cancel in-flight refetches so they don't clobber our optimistic write.
      await queryClient.cancelQueries({ queryKey: itemsKey })

      // Snapshot the current caches for rollback.
      const prevList = queryClient.getQueryData<Item[]>(itemsKey)
      const prevItem = queryClient.getQueryData<Item | null>(detailKey)

      // Optimistically patch the detail cache…
      queryClient.setQueryData<Item | null>(detailKey, (old) =>
        old ? { ...old, status } : old,
      )
      // …and the list cache.
      queryClient.setQueryData<Item[]>(itemsKey, (old) =>
        old ? old.map((it) => (it.id === id ? { ...it, status } : it)) : old,
      )

      return { prevList, prevItem }
    },
    onError: (_err, _status, context) => {
      // Roll back to the pre-mutation snapshot.
      if (context?.prevList) {
        queryClient.setQueryData(itemsKey, context.prevList)
      }
      if (context?.prevItem !== undefined) {
        queryClient.setQueryData(detailKey, context.prevItem)
      }
    },
    onSettled: () => {
      // Reconcile with the server once the dust settles.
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

// Stretch (+5): dependent query for the "More like this" panel. It stays
// disabled until the detail item has loaded and handed us a genre, so it
// never fires with an undefined genre.
export function useItemsByGenre(genre: string | undefined) {
  return useQuery({
    queryKey: ['items', 'genre', genre],
    queryFn: () => fetchItemsByGenre(genre as string),
    enabled: !!genre,
  })
}
