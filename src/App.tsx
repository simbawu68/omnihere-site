import { Navigate, Route, Routes } from 'react-router'
import Layout from '@/components/Layout'
import ScrollToTop from '@/components/ScrollToTop'
import About from '@/pages/About'
import Admin from '@/pages/Admin'
import Projects from '@/pages/Projects'
import PostPage from '@/pages/Post'
import Contact from '@/pages/Contact'

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
