export default function AboutPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">About GameVault</h1>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
          GameVault is a personal tracker for the video games you want to play,
          are playing, have finished, or have dropped. Browse your catalog,
          filter by status, search by title, then open any game to update its
          status, jot a note, and give it a 1–5 rating.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-semibold">Routing</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            React Router drives the catalog, status filters, and each game’s
            detail page, with the search query kept in the URL.
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-semibold">Data</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            TanStack Query loads the catalog from a json-server backend and
            keeps the list in sync when you make changes.
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-semibold">Preferences</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            A Zustand store remembers your theme (light/dark) and layout density
            across reloads.
          </p>
        </article>
      </div>
    </section>
  )
}
