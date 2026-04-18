// src/pages/PortfolioPage.jsx
import { useNavigate } from 'react-router-dom'
import PortfolioItem from '../components/PortfolioItem'
import PortfolioSummary from '../components/PortfolioSummary'
import { usePortfolio } from '../contexts/PortfolioContext'

function PortfolioPage() {
  const navigate = useNavigate()

  // Everything comes from context now
  const {
    items,
    removeFromPortfolio,
    updateAllocation,
    clearPortfolio,
    totalInvested,
    weightedReturn,
    riskDistribution,
    categoryDistribution
  } = usePortfolio()

  const portfolio = {
    items,
    totalInvested,
    weightedReturn,
    riskDistribution
  }

  // ---- RENDER: Empty ----
  if (items.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="page-header">
          <h1>My <span>Portfolio</span></h1>
          <p>Track and manage your financial investments</p>
        </div>

        <div className="portfolio-page">
          <div className="empty-state">
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📂</div>
            <h3>Your portfolio is empty</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              Browse products and click "Add to Portfolio" to start building
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                className="btn btn-gold"
                onClick={() => navigate('/products')}
              >
                Browse Products
              </button>
              <button
                className="btn btn-outline"
                onClick={() => navigate('/recommendations')}
              >
                View Recommendations
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ---- RENDER: With items ----
  return (
    <div className="page-wrapper">

      <div className="page-header">
        <h1>My <span>Portfolio</span></h1>
        <p>Track and manage your financial investments</p>
      </div>

      <div className="portfolio-page">
        <div className="portfolio-layout">

          {/* Left: Items */}
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <h2 style={{ fontSize: '1.1rem', color: 'var(--white-muted)' }}>
                {items.length} Product{items.length !== 1 ? 's' : ''} in Portfolio
              </h2>
              <button
                className="btn btn-outline"
                style={{ fontSize: '0.82rem' }}
                onClick={() => navigate('/products')}
              >
                + Add More
              </button>
            </div>

            <div className="portfolio-items-list">
              {items.map(item => (
                <PortfolioItem
                  key={item.id}
                  item={item}
                  onRemove={removeFromPortfolio}
                  onUpdateAmount={updateAllocation}
                />
              ))}
            </div>

            {/* Category Distribution */}
            {Object.keys(categoryDistribution).length > 0 && (
              <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '1.2rem',
                marginTop: '1.5rem'
              }}>
                <h4 style={{
                  fontSize: '0.82rem',
                  color: 'var(--white-dim)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: '0.8rem'
                }}>
                  Category Distribution
                </h4>

                {Object.entries(categoryDistribution).map(([cat, percent]) => {
                  const catIcons = {
                    savings: '🏦',
                    investment: '📈',
                    insurance: '🛡️',
                    crypto: '₿'
                  }
                  return (
                    <div className="risk-bar-row" key={cat}>
                      <span className="risk-bar-label" style={{ width: '90px' }}>
                        {catIcons[cat]} {cat}
                      </span>
                      <div className="risk-bar-track">
                        <div
                          className="risk-bar-fill"
                          style={{
                            width: `${percent}%`,
                            background: 'var(--gold)'
                          }}
                        />
                      </div>
                      <span className="risk-bar-percent">{percent}%</span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right: Summary */}
          <div>
            <PortfolioSummary portfolio={portfolio} />

            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '1.2rem',
              marginTop: '1rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '0.75rem',
                color: 'var(--white-dim)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: '0.5rem'
              }}>
                Projected Gain (1 Year)
              </div>
              <div style={{
                fontSize: '1.6rem',
                fontWeight: 700,
                color: 'var(--risk-low)'
              }}>
                + PKR {Math.round(
                  totalInvested * (weightedReturn / 100)
                ).toLocaleString()}
              </div>
              <div style={{
                fontSize: '0.8rem',
                color: 'var(--white-dim)',
                marginTop: '0.3rem'
              }}>
                Based on {weightedReturn}% weighted return
              </div>
            </div>

            <button
              className="btn btn-danger"
              style={{
                width: '100%',
                marginTop: '1rem',
                justifyContent: 'center'
              }}
              onClick={clearPortfolio}
            >
              Clear Portfolio
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default PortfolioPage