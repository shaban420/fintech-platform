// ============================================
// PORTFOLIO CALCULATIONS
// src/utils/portfolioCalculations.js
// ============================================

// ----------------------------------------
// Calculate total invested amount
// Simply sum all allocated amounts
// ----------------------------------------
export function calculateTotalInvested(items) {
  return items.reduce((total, item) => {
    return total + (item.allocatedAmount || 0)
  }, 0)
}

// ----------------------------------------
// Calculate weighted expected return
// Formula: sum of (allocation / total) * return
// Example:
//   Product A: PKR 50,000 at 5% return
//   Product B: PKR 50,000 at 15% return
//   Total: PKR 100,000
//   Weighted = (50000/100000)*5 + (50000/100000)*15
//            = 0.5*5 + 0.5*15
//            = 2.5 + 7.5
//            = 10% weighted return
// ----------------------------------------
export function calculateWeightedReturn(items, totalInvested) {
  if (totalInvested === 0) return 0

  const weighted = items.reduce((sum, item) => {
    const weight = (item.allocatedAmount || 0) / totalInvested
    return sum + weight * item.expectedReturn
  }, 0)

  return parseFloat(weighted.toFixed(2))
}

// ----------------------------------------
// Calculate risk distribution
// Returns percentage of portfolio in each
// risk level (low, medium, high)
// ----------------------------------------
export function calculateRiskDistribution(items, totalInvested) {
  if (totalInvested === 0) {
    return { low: 0, medium: 0, high: 0 }
  }

  // Sum up allocations per risk level
  const riskTotals = { low: 0, medium: 0, high: 0 }

  items.forEach(item => {
    const amount = item.allocatedAmount || 0
    if (riskTotals[item.riskLevel] !== undefined) {
      riskTotals[item.riskLevel] += amount
    }
  })

  // Convert to percentages
  return {
    low: parseFloat(((riskTotals.low / totalInvested) * 100).toFixed(1)),
    medium: parseFloat(((riskTotals.medium / totalInvested) * 100).toFixed(1)),
    high: parseFloat(((riskTotals.high / totalInvested) * 100).toFixed(1))
  }
}

// ----------------------------------------
// Calculate category distribution
// Returns percentage per category
// ----------------------------------------
export function calculateCategoryDistribution(items, totalInvested) {
  if (totalInvested === 0) return {}

  const categoryTotals = {}

  items.forEach(item => {
    const amount = item.allocatedAmount || 0
    if (!categoryTotals[item.category]) {
      categoryTotals[item.category] = 0
    }
    categoryTotals[item.category] += amount
  })

  // Convert to percentages
  const distribution = {}
  Object.keys(categoryTotals).forEach(cat => {
    distribution[cat] = parseFloat(
      ((categoryTotals[cat] / totalInvested) * 100).toFixed(1)
    )
  })

  return distribution
}

// ----------------------------------------
// Build complete portfolio stats object
// Call this whenever portfolio changes
// ----------------------------------------
export function calculatePortfolioStats(items) {
  const totalInvested = calculateTotalInvested(items)
  const weightedReturn = calculateWeightedReturn(items, totalInvested)
  const riskDistribution = calculateRiskDistribution(items, totalInvested)
  const categoryDistribution = calculateCategoryDistribution(items, totalInvested)

  return {
    totalInvested,
    weightedReturn,
    riskDistribution,
    categoryDistribution
  }
}