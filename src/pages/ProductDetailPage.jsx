// src/pages/ProductDetailPage.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchFinancialProducts } from '../utils/transformData'
import { sampleProducts } from '../utils/financialData'
import { generateDecisionInsight, calculateProjectedReturn } from '../utils/generateInsights'
import RiskBadge from '../components/RiskBadge'
import { usePortfolio } from '../contexts/PortfolioContext'
import { loadProducts } from '../utils/apiHelper'
// Category icons
const categoryIcons = {
  savings: '🏦',
  investment: '📈',
  insurance: '🛡️',
  crypto: '₿'
}

function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  // Context
  const { addToPortfolio, isInPortfolio } = usePortfolio()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  // Calculator state
  const [calcAmount, setCalcAmount] = useState('')
  const [calcYears, setCalcYears] = useState(3)

  // Fetch products and find matching one
 useEffect(() => {
  loadProducts(
    (data) => {
      const found = data.find(p => String(p.id) === String(id))
      if (found) {
        setProduct(found)
        setCalcAmount(found.minInvestment)
      } else {
        setNotFound(true)
      }
    },
    null,
    () => setLoading(false)
  )
}, [id])

  // Add to portfolio using context
  const handleAddToPortfolio = () => {
    addToPortfolio(product)
  }

  // Check if already in portfolio using context
  const added = product ? isInPortfolio(product.id) : false

  // Calculate projected return
  const projectedValue = calculateProjectedReturn(
    parseFloat(calcAmount),
    product?.expectedReturn,
    parseInt(calcYears)
  )

  const projectedProfit = projectedValue - parseFloat(calcAmount || 0)

  // ---- Loading ----
  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Loading product details...</p>
        </div>
      </div>
    )
  }

  // ---- Not Found ----
  if (notFound) {
    return (
      <div className="page-wrapper">
        <div className="empty-state" style={{ paddingTop: '6rem' }}>
          <h3>Product Not Found</h3>
          <p>The product ID "{id}" does not exist.</p>
          <button
            className="btn btn-gold"
            style={{ marginTop: '1.5rem' }}
            onClick={() => navigate('/products')}
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  // Generate dynamic insights
  const insights = generateDecisionInsight(product)

  return (
    <div className="page-wrapper">
      <div className="detail-page">

        {/* Back button */}
        <button
          className="btn btn-outline"
          style={{ marginBottom: '1.5rem', marginTop: '1rem' }}
          onClick={() => navigate('/products')}
        >
          ← Back to Products
        </button>

        {/* Product Header */}
        <div className="detail-header">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="detail-image"
            />
          ) : (
            <div className="detail-image-placeholder">
              {categoryIcons[product.category] || '💰'}
            </div>
          )}

          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: '0.8rem',
              color: 'var(--gold)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '0.4rem'
            }}>
              {product.category}
            </div>

            <h1 className="detail-title">{product.name}</h1>

            <div className="detail-badges">
              <RiskBadge riskLevel={product.riskLevel} />
              <span style={{
                background: 'rgba(245,166,35,0.1)',
                border: '1px solid var(--border-gold)',
                color: 'var(--gold)',
                padding: '3px 10px',
                borderRadius: '20px',
                fontSize: '0.78rem'
              }}>
                💧 {product.liquidity} liquidity
              </span>
              <span style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border)',
                color: 'var(--white-muted)',
                padding: '3px 10px',
                borderRadius: '20px',
                fontSize: '0.78rem'
              }}>
                ⏱ {product.timeHorizon} term
              </span>
            </div>

            <p style={{
              color: 'var(--white-dim)',
              fontSize: '0.9rem',
              lineHeight: '1.7',
              marginTop: '0.8rem'
            }}>
              {product.description}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="detail-stats-grid">
          <div className="detail-stat-card">
            <div className="detail-stat-value">{product.expectedReturn}%</div>
            <div className="detail-stat-label">Expected Annual Return</div>
          </div>
          <div className="detail-stat-card">
            <div className="detail-stat-value">
              PKR {product.minInvestment.toLocaleString()}
            </div>
            <div className="detail-stat-label">Minimum Investment</div>
          </div>
          <div className="detail-stat-card">
            <div className="detail-stat-value" style={{
              color: product.riskLevel === 'low'
                ? 'var(--risk-low)'
                : product.riskLevel === 'medium'
                ? 'var(--risk-medium)'
                : 'var(--risk-high)'
            }}>
              {product.riskLevel.toUpperCase()}
            </div>
            <div className="detail-stat-label">Risk Level</div>
          </div>
        </div>

        {/* Risk Visualization Bar */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          padding: '1.2rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            fontSize: '0.8rem',
            color: 'var(--white-dim)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            marginBottom: '0.8rem'
          }}>
            Risk Level Indicator
          </div>
          <div style={{
            height: '8px',
            background: 'var(--border)',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              borderRadius: '4px',
              transition: 'width 0.5s ease',
              width: product.riskLevel === 'low'
                ? '25%'
                : product.riskLevel === 'medium'
                ? '60%'
                : '90%',
              background: product.riskLevel === 'low'
                ? 'var(--risk-low)'
                : product.riskLevel === 'medium'
                ? 'var(--risk-medium)'
                : 'var(--risk-high)'
            }} />
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.75rem',
            color: 'var(--white-dim)',
            marginTop: '0.4rem'
          }}>
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>

        {/* Decision Insights */}
        <div className="insight-box">
          <h3>💡 Who Is This Product For?</h3>
          {insights.map((insight, index) => (
            <p key={index} style={{ marginBottom: '0.5rem' }}>
              • {insight}
            </p>
          ))}
        </div>

        {/* Return Calculator */}
        <div className="calculator-box">
          <h3>🧮 Return Projection Calculator</h3>
          <p style={{
            fontSize: '0.82rem',
            color: 'var(--white-dim)',
            marginBottom: '1rem'
          }}>
            Formula: A = P × (1 + r/100)^t — Compound interest
          </p>

          <div className="calculator-inputs">
            <input
              type="number"
              placeholder="Investment Amount (PKR)"
              value={calcAmount}
              min={product.minInvestment}
              onChange={e => setCalcAmount(e.target.value)}
            />
            <select
              value={calcYears}
              onChange={e => setCalcYears(e.target.value)}
            >
              <option value={1}>1 Year</option>
              <option value={2}>2 Years</option>
              <option value={3}>3 Years</option>
              <option value={5}>5 Years</option>
              <option value={10}>10 Years</option>
            </select>
          </div>

          {calcAmount && calcAmount >= product.minInvestment ? (
            <div className="calculator-result">
              <div className="calculator-result-value">
                PKR {projectedValue.toLocaleString()}
              </div>
              <div className="calculator-result-label">
                Total value after {calcYears} year{calcYears > 1 ? 's' : ''} &nbsp;|&nbsp;
                Profit:{' '}
                <span style={{ color: 'var(--risk-low)' }}>
                  +PKR {projectedProfit.toLocaleString()}
                </span>
              </div>
            </div>
          ) : (
            <div className="calculator-result">
              <div style={{ color: 'var(--white-dim)', fontSize: '0.9rem' }}>
                Enter an amount above PKR {product.minInvestment.toLocaleString()} to see projections
              </div>
            </div>
          )}
        </div>

        {/* Add to Portfolio */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          padding: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <div style={{ fontWeight: 600, marginBottom: '0.3rem' }}>
              Ready to invest?
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--white-dim)' }}>
              Add this product to your portfolio to track it
            </div>
          </div>

          <button
            className={`btn ${added ? 'btn-added' : 'btn-gold'}`}
            style={{ minWidth: '160px', justifyContent: 'center' }}
            onClick={handleAddToPortfolio}
          >
            {added ? '✓ Added to Portfolio' : '+ Add to Portfolio'}
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductDetailPage