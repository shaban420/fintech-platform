// ============================================
// FILTER LOGIC
// src/utils/filterProducts.js
// ============================================

// This function takes ALL products and current filters
// Returns only products that pass ALL filters (AND logic)
// If a filter is "empty/all" it doesn't exclude anything

export function filterProducts(products, filters) {
  return products.filter(product => {

    // FILTER 1: Risk Level
    // If no checkboxes selected = show all
    // If checkboxes selected = product must match one of them
    const passesRisk =
      filters.riskLevels.length === 0 ||
      filters.riskLevels.includes(product.riskLevel)

    // FILTER 2: Return Range
    // Product return must be between min and max
    const passesReturn =
      product.expectedReturn >= filters.minReturn &&
      product.expectedReturn <= filters.maxReturn

    // FILTER 3: Category
    // If no categories selected = show all
    const passesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(product.category)

    // FILTER 4: Liquidity
    // 'all' means no filter applied
    const passesLiquidity =
      filters.liquidity === 'all' ||
      product.liquidity === filters.liquidity

    // FILTER 5: Time Horizon
    // 'all' means no filter applied
    const passesTimeHorizon =
      filters.timeHorizon === 'all' ||
      product.timeHorizon === filters.timeHorizon

    // FILTER 6: Max Minimum Investment
    // Product's minimum investment must be within user's budget
    const passesInvestment =
      product.minInvestment <= filters.maxMinInvestment

    // AND logic — product must pass ALL filters
    return (
      passesRisk &&
      passesReturn &&
      passesCategory &&
      passesLiquidity &&
      passesTimeHorizon &&
      passesInvestment
    )
  })
}