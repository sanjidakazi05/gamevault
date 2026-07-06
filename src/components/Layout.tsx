import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import { densityTokens, useUiStore } from '../store/uiStore'

export default function Layout() {
  // Primitive selectors — each returns a string, so the component only
  // re-renders when that specific value changes.
  const theme = useUiStore((s) => s.theme)
  const density = useUiStore((s) => s.density)

  // Drive class-based dark mode by toggling `.dark` on <html>.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <NavBar />
      <main
        className={`mx-auto max-w-5xl px-4 sm:px-6 ${densityTokens[density].mainPad}`}
      >
        <Outlet />
      </main>
      <footer className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-slate-400 sm:px-6">
        GameVault · CSCI 39548 · Assignment 4
      </footer>
    </div>
  )
}
