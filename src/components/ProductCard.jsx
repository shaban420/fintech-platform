// src/components/ProductCard.jsx
import { useNavigate } from 'react-router-dom'
import RiskBadge from './RiskBadge'

const categoryIcons = {
  savings: '🏦',
  investment: '📈',
  insurance: '🛡️',
  crypto: '₿'
}

function ProductCard({ product, onAddToPortfolio, isInPortfolio }) {
  const navigate = useNavigate()

  // Safety check — if no product or no id, render nothing
  if (!product || product.id === undefined || product.id === null) {
    return null
  }

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`)
  }

  const handleAddToPortfolio = (e) => {
    e.stopPropagation()
    if (onAddToPortfolio) {
      onAddToPortfolio(product)
    }
  }

  return (
    <div className="product-card">

      {/* Image or placeholder */}
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="product-card-image"
        />
      ) : (
        <div className="product-card-image-placeholder">
          {categoryIcons[product.category] || '💰'}
        </div>
      )}

      {/* Card body */}
      <div className="product-card-body">
        <div className="product-card-category">{product.category}</div>
        <div className="product-card-name">{product.name}</div>

        <div className="product-card-stats">
          <div className="product-card-return">
            {product.expectedReturn}%
            <span> / yr</span>
          </div>
          <RiskBadge riskLevel={product.riskLevel} />
        </div>

        <div className="product-card-meta">
          <span>💧 {product.liquidity}</span>
          <span>⏱ {product.timeHorizon}</span>
          <span>Min: PKR {product.minInvestment.toLocaleString()}</span>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="product-card-overlay">
        <div className="overlay-return">{product.expectedReturn}%</div>
        <div className="overlay-label">Expected Annual Return</div>
        <RiskBadge riskLevel={product.riskLevel} />
        <p className="overlay-description">
          {product.description
            ? product.description.slice(0, 100) + '...'
            : 'No description available.'}
        </p>

        <button
          className="btn btn-gold"
          onClick={handleViewDetails}
        >
          View Details
        </button>

        <button
          className={`btn ${isInPortfolio ? 'btn-added' : 'btn-outline'}`}
          onClick={handleAddToPortfolio}
        >
          {isInPortfolio ? '✓ Added' : '+ Portfolio'}
        </button>
      </div>

    </div>
  )
}

export default ProductCard