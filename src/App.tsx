import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import CatalogPage from './pages/CatalogPage'
import DetailPage from './pages/DetailPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/list/:status" element={<CatalogPage />} />
        <Route path="/items/:id" element={<DetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* Catch-all 404 — MUST stay last, or path="*" would swallow every
            other route above it. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
