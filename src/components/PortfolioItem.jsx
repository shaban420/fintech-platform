// src/components/PortfolioItem.jsx
import RiskBadge from './RiskBadge'

function PortfolioItem({ item, onRemove, onUpdateAmount }) {
  return (
    <div className="portfolio-item">

      <div className="portfolio-item-info">
        <div className="portfolio-item-name">{item.name}</div>
        <div className="portfolio-item-meta">
          {item.category} • {item.expectedReturn}% return &nbsp;
          <RiskBadge riskLevel={item.riskLevel} />
        </div>
      </div>

      {/* Editable allocation amount */}
      <div className="portfolio-item-amount">
        <input
          type="number"
          min="0"
          step="1000"
          value={item.allocatedAmount || 0}
          onChange={e => onUpdateAmount(item.id, parseInt(e.target.value) || 0)}
          placeholder="PKR amount"
        />
      </div>

      <button
        className="btn btn-danger"
        onClick={() => onRemove(item.id)}
      >
        Remove
      </button>

    </div>
  )
}

export default PortfolioItem