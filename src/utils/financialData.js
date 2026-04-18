// ============================================
// FINANCIAL PRODUCT DATA MODEL
// src/utils/financialData.js
// ============================================

// This is our SAMPLE / FALLBACK data
// Used when API fails or for testing
// Each product follows strict financial logic:
// - Low risk = low-to-moderate return (3-7%)
// - Medium risk = moderate return (7-12%)
// - High risk = high return (12-27%) but volatile

export const sampleProducts = [
  {
    id: 'sav-001',
    name: 'Premium Savings Account',
    category: 'savings',
    description: 'A high-yield savings account offering stable returns with full liquidity. Ideal for emergency funds and short-term goals.',
    expectedReturn: 5.5,
    riskLevel: 'low',
    liquidity: 'easy',
    timeHorizon: 'short',
    minInvestment: 10000,
    image: null
  },
  {
    id: 'sav-002',
    name: 'Fixed Deposit Plan',
    category: 'savings',
    description: 'Lock your funds for a fixed period and earn guaranteed returns. Capital is fully protected.',
    expectedReturn: 6.8,
    riskLevel: 'low',
    liquidity: 'locked',
    timeHorizon: 'medium',
    minInvestment: 25000,
    image: null
  },
  {
    id: 'inv-001',
    name: 'Equity Growth Fund',
    category: 'investment',
    description: 'A diversified mutual fund investing in large-cap equities. Suitable for medium to long-term wealth building.',
    expectedReturn: 11.2,
    riskLevel: 'medium',
    liquidity: 'moderate',
    timeHorizon: 'long',
    minInvestment: 50000,
    image: null
  },
  {
    id: 'inv-002',
    name: 'Balanced Mutual Fund',
    category: 'investment',
    description: 'Mix of equities and bonds for balanced growth with moderate risk. Good for medium-term investors.',
    expectedReturn: 8.5,
    riskLevel: 'medium',
    liquidity: 'moderate',
    timeHorizon: 'medium',
    minInvestment: 25000,
    image: null
  },
  {
    id: 'ins-001',
    name: 'Term Life Insurance',
    category: 'insurance',
    description: 'Comprehensive life coverage with a savings component. Provides financial protection with steady returns.',
    expectedReturn: 6.2,
    riskLevel: 'low',
    liquidity: 'locked',
    timeHorizon: 'long',
    minInvestment: 15000,
    image: null
  },
  {
    id: 'ins-002',
    name: 'Health Shield Plan',
    category: 'insurance',
    description: 'Medical coverage plan with investment benefits. Low risk, predictable returns, and essential protection.',
    expectedReturn: 4.5,
    riskLevel: 'low',
    liquidity: 'locked',
    timeHorizon: 'long',
    minInvestment: 12000,
    image: null
  },
  {
    id: 'cry-001',
    name: 'Bitcoin Investment',
    category: 'crypto',
    description: 'Direct exposure to Bitcoin, the leading cryptocurrency. High volatility with significant growth potential.',
    expectedReturn: 24.5,
    riskLevel: 'high',
    liquidity: 'easy',
    timeHorizon: 'long',
    minInvestment: 5000,
    image: null
  },
  {
    id: 'cry-002',
    name: 'Crypto Diversified Fund',
    category: 'crypto',
    description: 'A basket of top cryptocurrencies to spread crypto risk. Still high risk but more diversified than single assets.',
    expectedReturn: 18.0,
    riskLevel: 'high',
    liquidity: 'easy',
    timeHorizon: 'long',
    minInvestment: 8000,
    image: null
  },
  {
    id: 'inv-003',
    name: 'Government Bonds Fund',
    category: 'investment',
    description: 'Invests in government-issued bonds. Very stable with modest returns. Excellent for conservative investors.',
    expectedReturn: 7.1,
    riskLevel: 'low',
    liquidity: 'moderate',
    timeHorizon: 'medium',
    minInvestment: 20000,
    image: null
  },
  {
    id: 'inv-004',
    name: 'Small Cap Growth Fund',
    category: 'investment',
    description: 'Invests in emerging small companies with high growth potential. Aggressive risk for aggressive returns.',
    expectedReturn: 19.5,
    riskLevel: 'high',
    liquidity: 'moderate',
    timeHorizon: 'long',
    minInvestment: 30000,
    image: null
  }
]

// ============================================
// DATA CONSISTENCY CHECKER
// Use this to verify your data makes sense
// ============================================

export function validateProduct(product) {
  const errors = []

  // Low risk should not have more than 8% return
  if (product.riskLevel === 'low' && product.expectedReturn > 8) {
    errors.push(`${product.name}: Low risk product has too high return (${product.expectedReturn}%)`)
  }

  // High risk should not have less than 10% return
  if (product.riskLevel === 'high' && product.expectedReturn < 10) {
    errors.push(`${product.name}: High risk product has suspiciously low return (${product.expectedReturn}%)`)
  }

  // Locked liquidity should not be short term
  if (product.liquidity === 'locked' && product.timeHorizon === 'short') {
    errors.push(`${product.name}: Locked liquidity doesn't make sense for short time horizon`)
  }

  return errors
}