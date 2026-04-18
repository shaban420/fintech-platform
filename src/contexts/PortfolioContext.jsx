// ============================================
// PORTFOLIO CONTEXT
// src/contexts/PortfolioContext.jsx
// Global state for portfolio — accessible
// from ANY component without prop drilling
// ============================================
import { createContext, useContext, useState } from 'react'
import { calculatePortfolioStats } from '../utils/portfolioCalculations'

// Step 1: Create the context object
const PortfolioContext = createContext()

// Step 2: Create the Provider component
// Wrap your app with this to give all children
// access to portfolio state and functions
export function PortfolioProvider({ children }) {

  const [items, setItems] = useState([])

  // ----------------------------------------
  // ADD product to portfolio
  // If already exists, do nothing
  // ----------------------------------------
  const addToPortfolio = (product) => {
    setItems(prev => {
      const exists = prev.find(p => p.id === product.id)
      if (exists) return prev
      return [
        ...prev,
        { ...product, allocatedAmount: product.minInvestment }
      ]
    })
  }

  // ----------------------------------------
  // REMOVE product from portfolio
  // ----------------------------------------
  const removeFromPortfolio = (productId) => {
    setItems(prev => prev.filter(p => p.id !== productId))
  }

  // ----------------------------------------
  // UPDATE allocated amount
  // ----------------------------------------
  const updateAllocation = (productId, newAmount) => {
    setItems(prev =>
      prev.map(p =>
        p.id === productId
          ? { ...p, allocatedAmount: newAmount }
          : p
      )
    )
  }

  // ----------------------------------------
  // CHECK if product is in portfolio
  // ----------------------------------------
  const isInPortfolio = (productId) => {
    return items.some(p => p.id === productId)
  }

  // ----------------------------------------
  // CLEAR entire portfolio
  // ----------------------------------------
  const clearPortfolio = () => setItems([])

  // Calculate stats fresh whenever items change
  const stats = calculatePortfolioStats(items)

  // Everything we expose to the rest of the app
  const value = {
    items,
    addToPortfolio,
    removeFromPortfolio,
    updateAllocation,
    isInPortfolio,
    clearPortfolio,
    totalInvested: stats.totalInvested,
    weightedReturn: stats.weightedReturn,
    riskDistribution: stats.riskDistribution,
    categoryDistribution: stats.categoryDistribution
  }

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  )
}

// Step 3: Custom hook for easy access
// Instead of importing useContext + PortfolioContext
// every time, just call usePortfolio()
export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio must be used inside PortfolioProvider')
  }
  return context
}