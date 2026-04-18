// src/pages/HomePage.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { fetchFinancialProducts } from '../utils/transformData'
import { sampleProducts } from '../utils/financialData'
import { usePortfolio } from '../contexts/PortfolioContext'
import { useUserProfile } from '../contexts/UserProfileContext'
import { loadProducts } from '../utils/apiHelper'
// Category config
const categories = [
  { key: 'all', label: 'All Products', icon: '💎' },
  { key: 'savings', label: 'Savings', icon: '🏦' },
  { key: 'investment', label: 'Investment', icon: '📈' },
  { key: 'insurance', label: 'Insurance', icon: '🛡️' },
  { key: 'crypto', label: 'Crypto', icon: '₿' }
]

function HomePage() {
  const navigate = useNavigate()
  const { addToPortfolio, isInPortfolio } = usePortfolio()
  const { profileComplete } = useUserProfile()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('all')

  // Fetch products on mount
  useEffect(() => {
  loadProducts(
    (data) => setProducts(data),
    null,
    () => setLoading(false)
  )
}, [])

  // ----------------------------------------
  // FEATURED PRODUCTS LOGIC
  // Dynamically pick best product per category
  // NOT hardcoded — picks highest return per category
  // ----------------------------------------
  const getFeaturedProducts = (allProducts) => {
    if (allProducts.length === 0) return []

    const featured = []
    const cats = ['savings', 'investment', 'insurance', 'crypto']

    cats.forEach(cat => {
      // Get all products in this category
      const catProducts = allProducts.filter(p => p.category === cat)
      if (catProducts.length === 0) return

      // Pick the one with highest return in this category
      const best = catProducts.reduce((prev, curr) =>
        curr.expectedReturn > prev.expectedReturn ? curr : prev
      )
      featured.push(best)
    })

    return featured
  }

  // ----------------------------------------
  // CATEGORY FILTER for featured section
  // When a category card is clicked, filter
  // the featured products shown below
  // ----------------------------------------
  const handleCategoryClick = (catKey) => {
    setActiveCategory(catKey)
    if (catKey !== 'all') {
      // Navigate to products page with a small delay for feel
      setTimeout(() => navigate(`/products`), 300)
    }
  }

  const featuredProducts = getFeaturedProducts(products)

  // Filter featured by active category
  const displayedProducts = activeCategory === 'all'
    ? featuredProducts
    : featuredProducts.filter(p => p.category === activeCategory)

  // Platform stats — calculated from real data
  const stats = {
    totalProducts: products.length,
    categories: 4,
    avgReturn: products.length > 0
      ? (products.reduce((sum, p) => sum + p.expectedReturn, 0) / products.length).toFixed(1)
      : 0,
    minInvestment: products.length > 0
      ? Math.min(...products.map(p => p.minInvestment)).toLocaleString()
      : 0
  }

  return (
    <div className="page-wrapper">

      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">

        {/* Cinematic background glow */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '300px',
          background: 'radial-gradient(ellipse, rgba(245,166,35,0.08) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>

        

          {/* Main title */}
          <h1 className="hero-title">
            Discover Your Next<br />
            <span>Financial Move</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle">
            A professional platform to explore, compare, and build
            your financial portfolio — powered by real data and
            personalized recommendations.
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <button
              className="btn btn-gold"
              style={{ padding: '0.9rem 2.5rem', fontSize: '1rem' }}
              onClick={() => navigate('/products')}
            >
              Explore Products
            </button>

            {profileComplete ? (
              <button
                className="btn btn-outline"
                style={{ padding: '0.9rem 2.5rem', fontSize: '1rem' }}
                onClick={() => navigate('/recommendations')}
              >
                My Recommendations
              </button>
            ) : (
              <button
                className="btn btn-outline"
                style={{ padding: '0.9rem 2.5rem', fontSize: '1rem' }}
                onClick={() => navigate('/profile')}
              >
                Create My Profile
              </button>
            )}
          </div>

          {/* Platform Stats */}
          {!loading && (
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">{stats.totalProducts}+</div>
                <div className="hero-stat-label">Products</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">{stats.categories}</div>
                <div className="hero-stat-label">Categories</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">{stats.avgReturn}%</div>
                <div className="hero-stat-label">Avg. Return</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">PKR {stats.minInvestment}</div>
                <div className="hero-stat-label">Min. Investment</div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* ===== CATEGORY NAVIGATION ===== */}
      <section style={{
        padding: '3rem 2rem 1rem',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <h2 className="section-title">
          Browse by <span>Category</span>
        </h2>
        <p className="section-subtitle">
          Click a category to explore products in that space
        </p>

        <div className="category-nav">
          {categories.map(cat => (
            <div
              key={cat.key}
              className={`category-card ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => handleCategoryClick(cat.key)}
            >
              <div className="category-card-icon">{cat.icon}</div>
              <div className="category-card-name">{cat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="featured-section">
        <h2 className="section-title">
          Featured <span>Products</span>
        </h2>
        <p className="section-subtitle">
          Top-performing product from each category — dynamically selected
        </p>

        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading featured products...</p>
          </div>
        ) : (
          <div className="products-grid">
            {displayedProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  animation: 'fadeInUp 0.4s ease forwards',
                  animationDelay: `${index * 0.1}s`,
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

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <button
            className="btn btn-outline"
            style={{ padding: '0.8rem 2.5rem', fontSize: '0.95rem' }}
            onClick={() => navigate('/products')}
          >
            View All Products →
          </button>
        </div>
      </section>

      {/* ===== HOW IT WORKS SECTION ===== */}
      <section style={{
        padding: '4rem 2rem',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            How It <span>Works</span>
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Three simple steps to find your ideal financial product
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                step: '01',
                title: 'Build Your Profile',
                desc: 'Tell us your risk tolerance, investment horizon, budget, and financial goals.',
                icon: '👤',
                action: () => navigate('/profile')
              },
              {
                step: '02',
                title: 'Get Recommendations',
                desc: 'Our engine matches you with the most suitable financial products based on your profile.',
                icon: '🎯',
                action: () => navigate('/recommendations')
              },
              {
                step: '03',
                title: 'Build Portfolio',
                desc: 'Add products to your portfolio, allocate amounts, and track your projected returns.',
                icon: '📊',
                action: () => navigate('/portfolio')
              }
            ].map(item => (
              <div
                key={item.step}
                onClick={item.action}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '2rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all var(--transition)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--border-gold)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-gold)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Step number */}
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  fontSize: '0.75rem',
                  color: 'var(--border-gold)',
                  fontWeight: 700,
                  letterSpacing: '1px'
                }}>
                  {item.step}
                </div>

                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                  {item.icon}
                </div>
                <h3 style={{
                  fontSize: '1.1rem',
                  color: 'var(--white)',
                  marginBottom: '0.8rem'
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontSize: '0.88rem',
                  color: 'var(--white-dim)',
                  lineHeight: '1.6'
                }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section style={{
        padding: '5rem 2rem',
        textAlign: 'center',
        background: 'radial-gradient(ellipse at center, #1a1500 0%, var(--bg-primary) 70%)'
      }}>
        <h2 style={{
          fontSize: '2rem',
          fontFamily: 'var(--font-heading)',
          marginBottom: '1rem'
        }}>
          Ready to Start <span style={{ color: 'var(--gold)' }}>Investing?</span>
        </h2>
        <p style={{
          color: 'var(--white-dim)',
          fontSize: '1rem',
          marginBottom: '2rem',
          maxWidth: '400px',
          margin: '0 auto 2rem'
        }}>
          Create your financial profile and let our platform
          do the heavy lifting for you.
        </p>
        <button
          className="btn btn-gold"
          style={{ padding: '1rem 3rem', fontSize: '1.05rem' }}
          onClick={() => navigate(profileComplete ? '/recommendations' : '/profile')}
        >
          {profileComplete ? 'View My Recommendations →' : 'Get Started →'}
        </button>
      </section>

    </div>
  )
}

export default HomePage