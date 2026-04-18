// ============================================
// RECOMMENDATION ENGINE
// src/utils/recommendations.js
// Takes user profile + all products
// Returns a sorted list of suitable products
// FULLY DYNAMIC — no hardcoded product IDs
// ============================================

export function getRecommendations(products, userProfile) {

  // Safety check — if no profile return empty
  if (!userProfile || !userProfile.riskTolerance) return []

  // ----------------------------------------
  // STEP 1: Risk Tolerance Mapping
  // Conservative → only low risk products
  // Moderate     → low and medium risk
  // Aggressive   → all risk levels
  // ----------------------------------------
  const riskMapping = {
    conservative: ['low'],
    moderate: ['low', 'medium'],
    aggressive: ['low', 'medium', 'high']
  }

  const allowedRisk = riskMapping[userProfile.riskTolerance] || ['low']

  // ----------------------------------------
  // STEP 2: Investment Horizon Mapping
  // Short  → only short term products
  // Medium → short and medium term
  // Long   → all time horizons
  // ----------------------------------------
  const horizonMapping = {
    short: ['short'],
    medium: ['short', 'medium'],
    long: ['short', 'medium', 'long']
  }

  const allowedHorizon = horizonMapping[userProfile.investmentHorizon] || ['short']

  // ----------------------------------------
  // STEP 3: Liquidity Preference Mapping
  // easy     → only easy liquidity
  // moderate → easy and moderate
  // locked   → all liquidity types
  // ----------------------------------------
  const liquidityMapping = {
    easy: ['easy'],
    moderate: ['easy', 'moderate'],
    locked: ['easy', 'moderate', 'locked']
  }

  const allowedLiquidity = liquidityMapping[userProfile.liquidityPreference] || ['easy']

  // ----------------------------------------
  // STEP 4: Filter by Budget
  // Only show products user can afford
  // ----------------------------------------
  const budget = parseInt(userProfile.monthlyCapacity) || 0

  const affordableProducts = products.filter(p => p.minInvestment <= budget)

  // ----------------------------------------
  // STEP 5: Apply All Filters Together
  // Product must pass ALL conditions (AND logic)
  // ----------------------------------------
  const recommended = affordableProducts.filter(p =>
    allowedRisk.includes(p.riskLevel) &&
    allowedHorizon.includes(p.timeHorizon) &&
    allowedLiquidity.includes(p.liquidity)
  )

  // ----------------------------------------
  // STEP 6: Sort by Relevance
  // Conservative → sort by lowest risk first
  //   then by highest return within same risk
  // Moderate → sort by best risk-return balance
  // Aggressive → sort by highest return first
  // ----------------------------------------
  if (userProfile.riskTolerance === 'conservative') {
    // Risk priority: low first
    // Within same risk level: higher return wins
    const riskOrder = { low: 1, medium: 2, high: 3 }
    return recommended.sort((a, b) => {
      if (riskOrder[a.riskLevel] !== riskOrder[b.riskLevel]) {
        return riskOrder[a.riskLevel] - riskOrder[b.riskLevel]
      }
      return b.expectedReturn - a.expectedReturn
    })
  }

  if (userProfile.riskTolerance === 'moderate') {
    // Sort by best return-to-risk ratio
    // ratio = expectedReturn / riskWeight
    const riskWeight = { low: 1, medium: 2, high: 3 }
    return recommended.sort((a, b) => {
      const ratioA = a.expectedReturn / riskWeight[a.riskLevel]
      const ratioB = b.expectedReturn / riskWeight[b.riskLevel]
      return ratioB - ratioA
    })
  }

  // Aggressive → highest return first
  return recommended.sort((a, b) => b.expectedReturn - a.expectedReturn)
}


// ----------------------------------------
// HELPER: Check if profile is complete
// All required fields must be filled
// ----------------------------------------
export function isProfileComplete(profile) {
  if (!profile) return false
  return (
    !!profile.riskTolerance &&
    !!profile.investmentHorizon &&
    !!profile.monthlyCapacity &&
    !!profile.liquidityPreference &&
    !!profile.investmentGoal
  )
}


// ----------------------------------------
// HELPER: Get a human-readable summary
// of why products were recommended
// ----------------------------------------
export function getRecommendationSummary(profile) {
  if (!profile) return ''

  const lines = []

  if (profile.riskTolerance === 'conservative') {
    lines.push('Showing only low-risk products to protect your capital.')
  } else if (profile.riskTolerance === 'moderate') {
    lines.push('Showing low and medium risk products for balanced growth.')
  } else {
    lines.push('Showing all risk levels sorted by highest return.')
  }

  if (profile.investmentHorizon === 'short') {
    lines.push('Filtered to short-term products only.')
  } else if (profile.investmentHorizon === 'medium') {
    lines.push('Including short and medium-term products.')
  } else {
    lines.push('Including all time horizons.')
  }

  lines.push(
    `Budget filter: products with minimum investment up to PKR ${parseInt(profile.monthlyCapacity).toLocaleString()}.`
  )

  return lines.join(' ')
}