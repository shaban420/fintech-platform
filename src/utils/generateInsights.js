// ============================================
// DECISION INSIGHT GENERATOR
// src/utils/generateInsights.js
// This is DYNAMIC — not hardcoded text
// Logic builds insights based on product attributes
// ============================================

export function generateDecisionInsight(product) {
  const insights = []

  // INSIGHT 1: Based on risk level
  if (product.riskLevel === 'low') {
    insights.push(
      'Suitable for conservative investors who prioritize capital preservation over high returns.'
    )
  } else if (product.riskLevel === 'medium') {
    insights.push(
      'Ideal for moderate investors seeking a balance between growth and stability.'
    )
  } else if (product.riskLevel === 'high') {
    insights.push(
      'Best for aggressive investors who are comfortable with significant volatility in exchange for higher potential returns.'
    )
  }

  // INSIGHT 2: Based on liquidity
  if (product.liquidity === 'locked') {
    insights.push(
      'Funds are locked for the investment period — early withdrawal may incur penalties. Do not invest money you may need urgently.'
    )
  } else if (product.liquidity === 'moderate') {
    insights.push(
      'Moderate liquidity — you can access funds but redemption may take a few business days.'
    )
  } else if (product.liquidity === 'easy') {
    insights.push(
      'High liquidity — funds can be accessed quickly, making this suitable as part of an emergency fund strategy.'
    )
  }

  // INSIGHT 3: Based on time horizon
  if (product.timeHorizon === 'long') {
    insights.push(
      'Optimal when held for 5+ years. Short-term market fluctuations are less relevant for long-term investors.'
    )
  } else if (product.timeHorizon === 'medium') {
    insights.push(
      'Designed for a 3-5 year investment window to allow sufficient time for growth.'
    )
  } else if (product.timeHorizon === 'short') {
    insights.push(
      'Suitable for short-term goals (1-2 years). Returns are predictable and stable.'
    )
  }

  // INSIGHT 4: Based on category
  if (product.category === 'crypto') {
    insights.push(
      'Cryptocurrency investments are highly volatile. Never invest more than you can afford to lose.'
    )
  } else if (product.category === 'insurance') {
    insights.push(
      'Insurance products provide both protection and returns — ideal for long-term financial security planning.'
    )
  } else if (product.category === 'investment') {
    insights.push(
      'Market-linked product — returns may vary based on market performance but historically outperform inflation.'
    )
  }

  // INSIGHT 5: Return vs risk check
  if (product.expectedReturn > 15 && product.riskLevel === 'high') {
    insights.push(
      `With a ${product.expectedReturn}% expected return, this is a high-reward opportunity — but high reward always comes with high risk.`
    )
  } else if (product.expectedReturn < 6 && product.riskLevel === 'low') {
    insights.push(
      `The ${product.expectedReturn}% return is modest but consistent — ideal for capital preservation goals.`
    )
  }

  return insights
}


// ============================================
// RETURN PROJECTION CALCULATOR
// Calculates how much you will have after N years
// Formula: A = P * (1 + r/100)^t
// P = principal, r = annual return %, t = years
// ============================================
export function calculateProjectedReturn(principal, annualReturnPercent, years) {
  if (!principal || !annualReturnPercent || !years) return 0

  // Compound interest formula
  const amount = principal * Math.pow(1 + annualReturnPercent / 100, years)
  return Math.round(amount)
}