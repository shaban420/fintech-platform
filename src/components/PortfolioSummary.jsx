// src/components/PortfolioSummary.jsx

function PortfolioSummary({ portfolio }) {
  const { items, totalInvested, weightedReturn, riskDistribution } = portfolio

  // Show warning if more than 70% is high risk
  const highRiskWarning = riskDistribution.high > 70

  return (
    <div className="portfolio-summary">
      <h3>📊 Portfolio Summary</h3>

      <div className="summary-stats">
        <div className="summary-stat">
          <div className="summary-stat-value">
            PKR {totalInvested.toLocaleString()}
          </div>
          <div className="summary-stat-label">Total Invested</div>
        </div>

        <div className="summary-stat">
          <div className="summary-stat-value">
            {weightedReturn.toFixed(2)}%
          </div>
          <div className="summary-stat-label">Weighted Return</div>
        </div>

        <div className="summary-stat">
          <div className="summary-stat-value">{items.length}</div>
          <div className="summary-stat-label">Products</div>
        </div>

        <div className="summary-stat">
          <div className="summary-stat-value">
            PKR {totalInvested > 0
              ? Math.round(totalInvested * (weightedReturn / 100)).toLocaleString()
              : 0}
          </div>
          <div className="summary-stat-label">Projected Gain/yr</div>
        </div>
      </div>

      {/* Risk Distribution Bars */}
      <div className="risk-distribution">
        <h4>Risk Distribution</h4>

        {['low', 'medium', 'high'].map(level => {
          const colors = {
            low: 'var(--risk-low)',
            medium: 'var(--risk-medium)',
            high: 'var(--risk-high)'
          }
          return (
            <div className="risk-bar-row" key={level}>
              <span className="risk-bar-label">{level}</span>
              <div className="risk-bar-track">
                <div
                  className="risk-bar-fill"
                  style={{
                    width: `${riskDistribution[level] || 0}%`,
                    background: colors[level]
                  }}
                />
              </div>
              <span className="risk-bar-percent">
                {(riskDistribution[level] || 0).toFixed(0)}%
              </span>
            </div>
          )
        })}
      </div>

      {/* High risk warning */}
      {highRiskWarning && (
        <div className="high-risk-warning">
          ⚠️ Over 70% of your portfolio is in high-risk products. Consider diversifying.
        </div>
      )}

    </div>
  )
}

export default PortfolioSummary