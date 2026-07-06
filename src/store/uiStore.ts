import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useShallow } from 'zustand/react/shallow'

export type Theme = 'light' | 'dark'
export type Density = 'compact' | 'comfortable'

interface UiState {
  theme: Theme
  density: Density
  toggleTheme: () => void
  setDensity: (density: Density) => void
}

// UI-only preferences. Server data (the catalog) lives in TanStack Query — it
// is deliberately kept out of this store.
export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: 'light',
      density: 'comfortable',
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setDensity: (density) => set({ density }),
    }),
    {
      // Stable storage key so preferences survive reloads.
      name: 'gamevault.ui',
      // partialize: persist only the data, never the action functions
      // (functions aren't serializable).
      partialize: (state) => ({ theme: state.theme, density: state.density }),
    },
  ),
)

// Stretch (+3): object-slice selector guarded by useShallow.
//
// The trap: a selector that returns a fresh object — `(s) => ({ theme, density })`
// — produces a NEW reference on every store update. React sees a changed
// reference and re-renders, which selects again, which returns another new
// object… an infinite re-render loop (or at least a render on every unrelated
// state change). useShallow does a shallow key/value comparison so the
// component only re-renders when theme or density actually change.
export function usePreferences() {
  return useUiStore(
    useShallow((s) => ({ theme: s.theme, density: s.density })),
  )
}

// Density → spacing tokens, kept in one place so the whole app scales together.
// Literal class strings so Tailwind's scanner keeps them in the build.
export const densityTokens: Record<
  Density,
  { cardPad: string; gridGap: string; mainPad: string }
> = {
  compact: { cardPad: 'p-3', gridGap: 'gap-2', mainPad: 'py-4' },
  comfortable: { cardPad: 'p-5', gridGap: 'gap-5', mainPad: 'py-7' },
}
