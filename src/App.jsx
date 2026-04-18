// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import ProfilePage from './pages/ProfilePage'
import RecommendationsPage from './pages/RecommendationsPage'
import PortfolioPage from './pages/PortfolioPage'
import { usePortfolio } from './contexts/PortfolioContext'

function AppContent() {
  const { items } = usePortfolio()

  return (
    <>
      <Navbar portfolioCount={items.length} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/recommendations" element={<RecommendationsPage />} />
        <Route path="*" element={
          <div className="page-wrapper">
            <div className="empty-state" style={{ paddingTop: '8rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎬</div>
              <h3>404 — Scene Not Found</h3>
              <p>This page does not exist.</p>
              <button
                className="btn btn-gold"
                style={{ marginTop: '1.5rem' }}
                onClick={() => window.location.href = '/'}
              >
                Back to Home
              </button>
            </div>
          </div>
        } />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App