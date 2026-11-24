import { MotionConfig } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { BackgroundDecor } from './components/BackgroundDecor'
import { BackToTop } from './components/BackToTop'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import Home from './pages/Home'

const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    // `reducedMotion="user"` disables transform animations for visitors who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-svh overflow-x-clip">
        <a
          href="#main"
          className="sr-only-focusable fixed top-3 left-3 z-[70] rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-lg"
        >
          Skip to main content
        </a>
        <BackgroundDecor />
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="*"
              element={
                <Suspense fallback={<div className="min-h-[85svh]" />}>
                  <NotFound />
                </Suspense>
              }
            />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}
