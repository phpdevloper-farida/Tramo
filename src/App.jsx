import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/motion/PageTransition';
import NavratriExperience from './components/NavratriExperience';

// Lazy-loaded Pages for Optimal Code Splitting & Sub-Second Initial Load
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const CorporateGifting = lazy(() => import('./pages/CorporateGifting'));
const Lending = lazy(() => import('./pages/Lending'));
const About = lazy(() => import('./pages/About'));
const FuturePlan = lazy(() => import('./pages/FuturePlan'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Faq = lazy(() => import('./pages/Faq'));
const Contact = lazy(() => import('./pages/Contact'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Grievance = lazy(() => import('./pages/Grievance'));
const Refund = lazy(() => import('./pages/Refund'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function PageLoader() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: 36,
        height: 36,
        border: '3px solid #f1f5f9',
        borderTopColor: 'var(--brand-red, #dc2626)',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite'
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#090d16]">
      <NavratriExperience />
      <ScrollToTop />
      <Navbar />

      <main className="flex-grow">
        <PageTransition>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/corporate-gifting" element={<CorporateGifting />} />
              <Route path="/gifting" element={<CorporateGifting />} />
              <Route path="/lending" element={<Lending />} />
              <Route path="/about" element={<About />} />
              <Route path="/future-plan" element={<FuturePlan />} />
              <Route path="/blogs" element={<Blog />} />
              <Route path="/blogs/:slug" element={<BlogPost />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Legal Pages & Aliases */}
              <Route path="/legal/terms" element={<Terms />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/legal/privacy" element={<Privacy />} />
              <Route path="/privacy-policy" element={<Privacy />} />
              <Route path="/legal/grievance" element={<Grievance />} />
              <Route path="/grievance-policy" element={<Grievance />} />
              <Route path="/legal/refund" element={<Refund />} />
              <Route path="/refund-policy" element={<Refund />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}
