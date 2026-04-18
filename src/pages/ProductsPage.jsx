// src/pages/ProductsPage.jsx
import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import FilterPanel, { defaultFilters } from '../components/FilterPanel'
import { filterProducts } from '../utils/filterProducts'
import { loadProducts } from '../utils/apiHelper'
import { usePortfolio } from '../contexts/PortfolioContext'
import ErrorBanner from '../components/ErrorBanner'

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [filters, setFilters] = useState(defaultFilters)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Use context instead of local state
  const { addToPortfolio, isInPortfolio } = usePortfolio()

  // Fetch products on mount using centralized helper
  useEffect(() => {
    setLoading(true)
    loadProducts(
      (data) => setProducts(data),
      (errMsg) => setError(errMsg),
      () => setLoading(false)
    )
  }, [])

  // Apply all filters
  const filteredProducts = filterProducts(products, filters)

  return (
    <div className="page-wrapper">

      {/* Page Header */}
      <div className="page-header">
        <h1>Financial <span>Products</span></h1>
        <p>Explore and filter from our full range of financial instruments</p>
      </div>

      {/* Error Banner — dismissible */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>
        <ErrorBanner
          message={error}
          onDismiss={() => setError(null)}
        />
      </div>

      {/* Main layout: sidebar filters + product grid */}
      <div className="products-layout">

        {/* Filter Sidebar */}
        <aside>
          <FilterPanel
            filters={filters}
            onFilterChange={setFilters}
            productCount={filteredProducts.length}
          />
        </aside>

        {/* Product Grid */}
        <main>
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Loading financial products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔍</div>
              <h3>No products match your filters</h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Try adjusting or resetting your filters to see more results
              </p>
              <button
                className="btn btn-outline"
                onClick={() => setFilters(defaultFilters)}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  style={{
                    animation: 'fadeInUp 0.35s ease forwards',
                    animationDelay: `${index * 0.05}s`,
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
        </main>

      </div>
    </div>
  )
}

export default ProductsPage