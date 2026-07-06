# 🎮 GameVault

**GameVault** is a personal tracker for the video games you want to play, are
playing, have finished, or have dropped. Browse your catalog, filter by status,
search by title (with the query kept in the URL), and open any game to change
its status, jot a note, and give it a 1–5 rating. Your theme (light/dark) and
layout density are remembered across reloads.

Built for **Hunter College CSCI 39548 — Assignment 4 (MyShelf)**. The assignment
lets you pick a theme; I chose **video games**, so "MyShelf" became "GameVault."

> The React front-end talks to a `json-server` backend over a `db.json` file.

![GameVault catalog, light theme](docs/screenshots/catalog-light.png)

---

## Theme chosen & stretch features (submission note)

I built **GameVault**, a video-game tracker: 24 seeded games across four
statuses (want / playing / finished / dropped) that you can filter, search,
re-status, rate, and annotate. On top of the required 100 points I implemented
four bonus features: **optimistic status updates** (the badge flips instantly
and rolls back if the request fails), a **dependent "More like this" query**
that only runs once a game's genre has loaded, a **`useShallow` object selector**
for reading theme + density together without a re-render loop, and a
**URL-driven per-user view** (`?owner=alex`) that filters to one person's shelf.
The whole UI is responsive and supports a persisted light/dark theme and a
compact/comfortable density.

---

## Tech stack — the three pillars

| Pillar | Library | Where |
| --- | --- | --- |
| **Routing + URL state** | React Router (`react-router-dom`) | [`src/App.tsx`](src/App.tsx), [`src/components/NavBar.tsx`](src/components/NavBar.tsx), [`src/components/SearchBar.tsx`](src/components/SearchBar.tsx) |
| **Server state** | TanStack Query (`@tanstack/react-query`) | [`src/hooks/useItems.ts`](src/hooks/useItems.ts) |
| **UI/client state** | Zustand + `persist` | [`src/store/uiStore.ts`](src/store/uiStore.ts) |

Also: **Vite** + **TypeScript** (strict, no `any`), **Tailwind CSS v4**, and
**json-server** as the backend.

---

## How the requirements are met

### React Router
- Routes: `/` (catalog), `/list/:status` (filtered), `/items/:id` (detail),
  `/about`, and a catch-all `*` 404 that is kept **last** in the table.
- `:id` and `:status` are read with `useParams`; ids are converted with `Number(...)`.
- The catalog search box writes to `?q=...` via `useSearchParams`, so refreshing
  restores the search and a pasted URL works.
- A persistent top nav uses `<NavLink>`; the active link gets a violet pill via
  `isActive`, and the Home link uses `end` so it doesn't highlight everywhere.

### TanStack Query
- `useItems()` → `queryKey: ["items"]` loads the full catalog.
- `useItem(id)` → `queryKey: ["items", id]` loads a single game.
- Three mutations — **status**, **note**, **rating** — each `PATCH` the item and
  `invalidateQueries({ queryKey: ["items"] })` on success so the list refetches.
- Every page renders a **loading** state (skeletons / spinner) and an **error**
  state; the detail page shows a **"Not found"** message for a bad id (a 404 from
  json-server is mapped to `null`).

### Zustand
- `useUiStore` holds `theme` (`toggleTheme`) and `density` (`setDensity`).
- Wrapped in `persist` with a stable name `"gamevault.ui"` and `partialize` so
  only the data (not the action functions) is serialized.
- Components read `theme`/`density` as primitives via selectors — no whole-store
  reads and no prop drilling. Server data stays in TanStack Query, never Zustand.

### Data layer
- `db.json` / `db.seed.json` hold **24 games**: 6 want, 6 playing, 8 finished,
  4 dropped; 11 genres; 22 studios — every schema rule satisfied.
- `npm run reset-db` restores the pristine seed.
- A single `API_URL` constant in [`src/lib/api.ts`](src/lib/api.ts) — no
  hardcoded URLs scattered around.

---

## Stretch features (bonus)

| Feature | Where |
| --- | --- |
| **Optimistic status update** — `onMutate` patches the cache instantly, `onError` rolls back, `onSettled` reconciles | [`src/hooks/useItems.ts`](src/hooks/useItems.ts) (`useUpdateStatus`) |
| **Dependent "More like this" query** — `enabled: !!genre`, fetches related by genre | [`src/hooks/useItems.ts`](src/hooks/useItems.ts) + [`src/components/MoreLikeThis.tsx`](src/components/MoreLikeThis.tsx) |
| **`useShallow` object selector** — reads `{ theme, density }` together, with a comment on the fresh-object re-render trap | [`src/store/uiStore.ts`](src/store/uiStore.ts) (`usePreferences`) |
| **Per-user view** — `?owner=alex` filters the catalog to one shelf, URL-driven, no auth | [`src/lib/owners.ts`](src/lib/owners.ts) + [`src/components/OwnerFilter.tsx`](src/components/OwnerFilter.tsx) |

---

## Running locally

Requires Node 18+ (developed on Node 25). You need **two terminals**.

```bash
# install dependencies
npm install

# Terminal A — the backend (json-server on :3001)
npm run server

# Terminal B — the Vite dev server (:5173)
npm run dev
```

Then open <http://localhost:5173>.

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on `:5173` |
| `npm run server` | json-server watching `db.json` on `:3001` |
| `npm run reset-db` | Restore `db.json` from `db.seed.json` |
| `npm run build` | Type-check (`tsc -b`) and build for production |

> **Note:** json-server rewrites `db.json` as you make changes. Run
> `npm run reset-db` to get back to the seeded 24 games.

---

## Project structure

```
src/
  main.tsx              Providers: BrowserRouter > QueryClientProvider > App
  App.tsx               Route table
  types.ts              Item / Status types + helpers
  lib/
    api.ts              Single API_URL + typed fetch/patch helpers
    owners.ts           Demo per-user shelves (?owner=)
  hooks/
    useItems.ts         Queries + 3 mutations (+ optimistic + dependent)
  store/
    uiStore.ts          Zustand store (theme + density) with persist
  components/           NavBar, SearchBar, ItemCard, StatusBadge, RatingStars,
                        Spinner, StateMessage, MoreLikeThis, OwnerFilter, Layout
  pages/                CatalogPage, DetailPage, AboutPage, NotFoundPage
db.json / db.seed.json  json-server data + seed
```

---

## Screenshots

| Detail page | Dark theme | Mobile |
| --- | --- | --- |
| ![Detail](docs/screenshots/detail.png) | ![Dark](docs/screenshots/catalog-dark.png) | ![Mobile](docs/screenshots/catalog-mobile.png) |

---

## A note on AI use

Per the course AI policy: I used an AI assistant to help scaffold the project,
draft the Tailwind styling, and speed up boilerplate. I reviewed and understand
every line — the query-key design (`["items"]` vs `["items", id]`), why the
optimistic mutation snapshots and rolls back, why `partialize` skips the store
actions, and why the object selector needs `useShallow`. The architecture and
all the decisions above are ones I can explain and defend.
