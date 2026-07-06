// Stretch (+2): demo per-user shelves, driven entirely by the ?owner= query
// param — no auth. The mandatory db.json schema has no owner field, so owners
// are assigned deterministically on the client from the item id. This keeps
// the data schema untouched while still demonstrating a URL-driven per-user
// view (e.g. /?owner=alex or /list/active?owner=blair).

export const OWNERS = ['alex', 'blair', 'casey'] as const
export type Owner = (typeof OWNERS)[number]

export function ownerForItem(id: number): Owner {
  return OWNERS[id % OWNERS.length]
}

export function isOwner(value: string): value is Owner {
  return (OWNERS as readonly string[]).includes(value)
}
