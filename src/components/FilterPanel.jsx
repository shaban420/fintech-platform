// src/components/FilterPanel.jsx

// Default filter state — export so other components can use it
export const defaultFilters = {
  riskLevels: [],        // [] means all selected
  minReturn: 0,
  maxReturn: 30,
  categories: [],        // [] means all selected
  liquidity: 'all',
  timeHorizon: 'all',
  maxMinInvestment: 1000000
}

function FilterPanel({ filters, onFilterChange, productCount }) {

  // Toggle a checkbox value in an array
  const toggleArrayFilter = (key, value) => {
    const current = filters[key]
    const updated = current.includes(value)
      ? current.filter(v => v !== value)  // remove if exists
      : [...current, value]               // add if not exists
    onFilterChange({ ...filters, [key]: updated })
  }

  const handleReset = () => {
    onFilterChange(defaultFilters)
  }

  return (
    <div className="filter-panel">
      <h3>🎯 Filters</h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--white-dim)', marginBottom: '1rem' }}>
        {productCount} product{productCount !== 1 ? 's' : ''} found
      </p>

      {/* Risk Level - Checkboxes */}
      <div className="filter-group">
        <label>Risk Level</label>
        <div className="checkbox-group">
          {['low', 'medium', 'high'].map(level => (
            <label key={level}>
              <input
                type="checkbox"
                checked={filters.riskLevels.includes(level)}
                onChange={() => toggleArrayFilter('riskLevels', level)}
              />
              <RiskLabel level={level} />
            </label>
          ))}
        </div>
      </div>

      {/* Return Range - Range slider */}
      <div className="filter-group">
        <label>Min Return: {filters.minReturn}%</label>
        <input
          type="range"
          min="0"
          max="30"
          step="0.5"
          value={filters.minReturn}
          onChange={e => onFilterChange({ ...filters, minReturn: parseFloat(e.target.value) })}
        />
        <label style={{ marginTop: '0.5rem' }}>Max Return: {filters.maxReturn}%</label>
        <input
          type="range"
          min="0"
          max="30"
          step="0.5"
          value={filters.maxReturn}
          onChange={e => onFilterChange({ ...filters, maxReturn: parseFloat(e.target.value) })}
        />
        <div className="range-display">
          <span>{filters.minReturn}%</span>
          <span>{filters.maxReturn}%</span>
        </div>
      </div>

      {/* Category - Checkboxes */}
      <div className="filter-group">
        <label>Category</label>
        <div className="checkbox-group">
          {['savings', 'investment', 'insurance', 'crypto'].map(cat => (
            <label key={cat}>
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleArrayFilter('categories', cat)}
              />
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </label>
          ))}
        </div>
      </div>

      {/* Liquidity - Dropdown */}
      <div className="filter-group">
        <label>Liquidity</label>
        <select
          value={filters.liquidity}
          onChange={e => onFilterChange({ ...filters, liquidity: e.target.value })}
        >
          <option value="all">All</option>
          <option value="easy">Easy</option>
          <option value="moderate">Moderate</option>
          <option value="locked">Locked</option>
        </select>
      </div>

      {/* Time Horizon - Dropdown */}
      <div className="filter-group">
        <label>Time Horizon</label>
        <select
          value={filters.timeHorizon}
          onChange={e => onFilterChange({ ...filters, timeHorizon: e.target.value })}
        >
          <option value="all">All</option>
          <option value="short">Short Term</option>
          <option value="medium">Medium Term</option>
          <option value="long">Long Term</option>
        </select>
      </div>

      {/* Max Minimum Investment */}
      <div className="filter-group">
        <label>Max Min. Investment (PKR)</label>
        <input
          type="number"
          min="0"
          step="5000"
          value={filters.maxMinInvestment}
          onChange={e => onFilterChange({ ...filters, maxMinInvestment: parseInt(e.target.value) || 0 })}
        />
      </div>

      <button className="filter-reset-btn" onClick={handleReset}>
        Reset All Filters
      </button>
    </div>
  )
}

// Small helper component inside this file
function RiskLabel({ level }) {
  const colors = { low: 'var(--risk-low)', medium: 'var(--risk-medium)', high: 'var(--risk-high)' }
  return <span style={{ color: colors[level], textTransform: 'capitalize' }}>{level} Risk</span>
}

export default FilterPanel