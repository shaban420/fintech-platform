// src/pages/RecommendationsPage.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { fetchFinancialProducts } from '../utils/transformData'
import { sampleProducts } from '../utils/financialData'
import { getRecommendations, isProfileComplete, getRecommendationSummary } from '../utils/recommendations'
import { usePortfolio } from '../contexts/PortfolioContext'
import { useUserProfile } from '../contexts/UserProfileContext'
import { loadProducts } from '../utils/apiHelper'
function RecommendationsPage() {
  const navigate = useNavigate()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // Get portfolio actions from context
  const { addToPortfolio, isInPortfolio } = usePortfolio()

  // Get profile from context
  const { profile, profileComplete } = useUserProfile()

  // Fetch products on mount
useEffect(() => {
  loadProducts(
    (data) => setProducts(data),
    null,
    () => setLoading(false)
  )
}, [])

  // Run recommendation engine
  const recommended = profileComplete
    ? getRecommendations(products, profile)
    : []

  const summary = profileComplete
    ? getRecommendationSummary(profile)
    : ''

  // ---- No Profile ----
  if (!profileComplete) {
    return (
      <div className="page-wrapper">
        <div className="page-header">
          <h1>Your <span>Recommendations</span></h1>
          <p>Personalized products based on your financial profile</p>
        </div>

        <div className="recommendations-page">
          <div className="no-profile-box">
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👤</div>
            <h3>No Profile Found</h3>
            <p>
              You need to complete your financial profile before
              we can generate personalized recommendations.
            </p>
            <button
              className="btn btn-gold"
              onClick={() => navigate('/profile')}
            >
              Create My Profile
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ---- Loading ----
  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Finding your best matches...</p>
        </div>
      </div>
    )
  }

  // ---- Recommendations ----
  return (
    <div className="page-wrapper">

      <div className="page-header">
        <h1>Your <span>Recommendations</span></h1>
        <p>Personalized products based on your financial profile</p>
      </div>

      <div className="recommendations-page">

        {/* Profile Summary Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #1a1500, var(--bg-card))',
          border: '1px solid var(--border-gold)',
          borderRadius: 'var(--radius)',
          padding: '1.2rem 1.5rem',
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <div style={{
              fontSize: '0.75rem',
              color: 'var(--gold)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '0.4rem'
            }}>
              Active Profile
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--white-muted)' }}>
              {summary}
            </div>
          </div>

          {/* Profile tags */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {[
              profile.riskTolerance,
              profile.investmentHorizon,
              profile.liquidityPreference
            ].map(tag => (
              <span key={tag} style={{
                background: 'rgba(245,166,35,0.1)',
                border: '1px solid var(--border-gold)',
                color: 'var(--gold)',
                padding: '3px 10px',
                borderRadius: '20px',
                fontSize: '0.78rem',
                textTransform: 'capitalize'
              }}>
                {tag}
              </span>
            ))}
          </div>

          <button
            className="btn btn-outline"
            style={{ fontSize: '0.82rem' }}
            onClick={() => navigate('/profile')}
          >
            Edit Profile
          </button>
        </div>

        {/* Results count */}
        <div style={{
          marginBottom: '1.5rem',
          color: 'var(--white-dim)',
          fontSize: '0.9rem'
        }}>
          Found{' '}
          <span style={{ color: 'var(--gold)', fontWeight: 700 }}>
            {recommended.length}
          </span>
          {' '}product{recommended.length !== 1 ? 's' : ''} matching your profile
        </div>

        {/* No matches */}
        {recommended.length === 0 ? (
          <div className="empty-state">
            <h3>No products match your current profile</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              Try increasing your monthly capacity or adjusting
              your risk tolerance to see more options.
            </p>
            <button
              className="btn btn-gold"
              onClick={() => navigate('/profile')}
            >
              Update Profile
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {recommended.map((product, index) => (
              <div
                key={product.id}
                style={{
                  animation: 'fadeInUp 0.3s ease forwards',
                  animationDelay: `${index * 0.07}s`,
                  opacity: 0
                }}
              >
                <ProductCard
                  product={product}
                  onAddToPortfolio={addToPortfolio}
                  isInPortfolio={isInPortfolio(product.id)}
                />
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default RecommendationsPage