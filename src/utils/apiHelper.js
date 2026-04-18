// src/utils/apiHelper.js
// Centralized API fetch with error handling
// All pages use this instead of raw fetch

import { fetchFinancialProducts } from './transformData'
import { sampleProducts } from './financialData'

export async function loadProducts(onSuccess, onError, onFinally) {
  try {
    const data = await fetchFinancialProducts()

    // Validate we got an array back
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('No products returned from API')
    }

    onSuccess(data)

  } catch (error) {
    console.error('API failed, using sample data:', error.message)

    // Always fall back to sample data — never leave user with nothing
    onSuccess(sampleProducts)

    // Optionally notify about fallback
    if (onError) onError('Could not load live data — showing sample products.')

  } finally {
    if (onFinally) onFinally()
  }
}