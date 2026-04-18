// ============================================
// API DATA TRANSFORMATION
// src/utils/transformData.js
// ============================================

// STEP 1: Map API categories to our financial categories
// This is deterministic — same category always maps to same financial type
const categoryMapping = {
  'electronics': 'investment',
  'jewelery': 'savings',
  "men's clothing": 'insurance',
  "women's clothing": 'crypto'
}

// STEP 2: Map financial category to risk level
// Logic: investments carry medium risk, savings are low risk,
// insurance is low risk, crypto is always high risk
const riskMapping = {
  'investment': 'medium',
  'savings': 'low',
  'insurance': 'low',
  'crypto': 'high'
}

// STEP 3: Map risk level to expected return range
// Low risk = 3-7%, Medium = 7-12%, High = 12-27%
// We use product ID (price) to make it deterministic, not random
const getExpectedReturn = (riskLevel, price) => {
  // We use price as a seed to get consistent values
  const seed = price % 10 // gives a number 0-9

  if (riskLevel === 'low') {
    return parseFloat((3 + (seed / 10) * 4).toFixed(2)) // 3.0 - 7.0%
  }
  if (riskLevel === 'medium') {
    return parseFloat((7 + (seed / 10) * 5).toFixed(2)) // 7.0 - 12.0%
  }
  if (riskLevel === 'high') {
    return parseFloat((12 + (seed / 10) * 15).toFixed(2)) // 12.0 - 27.0%
  }
  return 5.0
}

// STEP 4: Assign liquidity based on category and risk
// Logic:
// - Crypto: easy (you can sell anytime on exchanges)
// - Savings: easy (bank accounts are accessible)
// - Investment: moderate (funds take time to redeem)
// - Insurance: locked (insurance plans have lock-in periods)
export function assignLiquidity(category) {
  const liquidityMap = {
    'crypto': 'easy',
    'savings': 'easy',
    'investment': 'moderate',
    'insurance': 'locked'
  }
  return liquidityMap[category] || 'moderate'
}

// STEP 5: Assign time horizon based on risk level
// Logic:
// - Low risk: short term (savings, insurance = preserve capital quickly)
// - Medium risk: medium term (investments need time to grow)
// - High risk: long term (crypto needs time to recover from volatility)
export function assignTimeHorizon(riskLevel) {
  const horizonMap = {
    'low': 'short',
    'medium': 'medium',
    'high': 'long'
  }
  return horizonMap[riskLevel] || 'medium'
}

// ============================================
// MAIN TRANSFORMATION FUNCTION
// Converts ONE Fake Store API product into
// our financial product format
// ============================================
export function transformToFinancialProduct(apiProduct) {
  // Map the API category to our financial category
  const category = categoryMapping[apiProduct.category] || 'investment'

  // Get risk level based on category
  const riskLevel = riskMapping[category]

  // Get deterministic expected return using price as seed
  const expectedReturn = getExpectedReturn(riskLevel, apiProduct.price)

  // Get liquidity and time horizon
  const liquidity = assignLiquidity(category)
  const timeHorizon = assignTimeHorizon(riskLevel)

  // Scale price to a realistic PKR investment amount
  // Fake Store prices are in dollars ($10-$1000)
  // We multiply by 1000 to simulate PKR amounts
  const minInvestment = Math.round(apiProduct.price * 1000)

  // Return the transformed financial product
  return {
    id: apiProduct.id,
    name: apiProduct.title,
    category: category,
    description: apiProduct.description,
    expectedReturn: expectedReturn,
    riskLevel: riskLevel,
    liquidity: liquidity,
    timeHorizon: timeHorizon,
    minInvestment: minInvestment,
    image: apiProduct.image
  }
}

// ============================================
// FETCH + TRANSFORM ALL PRODUCTS
// Call this function from your components
// ============================================
export async function fetchFinancialProducts() {
  const response = await fetch('https://fakestoreapi.com/products')

  if (!response.ok) {
    throw new Error('Failed to fetch products from API')
  }

  const apiProducts = await response.json()

  // Transform every product from API format to financial format
  const financialProducts = apiProducts.map(transformToFinancialProduct)

  return financialProducts
}