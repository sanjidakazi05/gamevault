// Baseline landing screen. Replaced by the router + pages in the next branch;
// kept minimal here just to confirm Vite + Tailwind are wired correctly.
export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-900">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">🎮 GameVault</h1>
        <p className="mt-2 text-slate-500">
          Your personal video-game shelf. Setup in progress…
        </p>
      </div>
    </div>
  )
}
