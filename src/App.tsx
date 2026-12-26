import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Layout from '@/components/Layout'
import ScrollToTop from '@/components/ScrollToTop'
import About from '@/pages/About'
import Projects from '@/pages/Projects'
import PostPage from '@/pages/Post'
import Contact from '@/pages/Contact'

const Admin = lazy(() => import('@/pages/Admin'))

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="/admin" element={<Suspense fallback={<p className="px-6 py-10 text-sm text-neutral-500">Loading…</p>}><Admin /></Suspense>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
