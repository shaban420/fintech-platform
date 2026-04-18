// ============================================
// USER PROFILE CONTEXT
// src/contexts/UserProfileContext.jsx
// Global state for user profile
// ============================================
import { createContext, useContext, useState } from 'react'
import { getRecommendations, isProfileComplete } from '../utils/recommendations'

// Step 1: Create the context
const UserProfileContext = createContext()

// Step 2: Create the Provider
export function UserProfileProvider({ children }) {

  // Load from localStorage on first render
  const saved = localStorage.getItem('userProfile')
  const [profile, setProfile] = useState(
    saved ? JSON.parse(saved) : null
  )

  // ----------------------------------------
  // UPDATE profile and save to localStorage
  // ----------------------------------------
  const updateProfile = (newProfile) => {
    setProfile(newProfile)
    localStorage.setItem('userProfile', JSON.stringify(newProfile))
  }

  // ----------------------------------------
  // CLEAR profile
  // ----------------------------------------
  const clearProfile = () => {
    setProfile(null)
    localStorage.removeItem('userProfile')
  }

  // ----------------------------------------
  // GET recommendations based on profile
  // Pass in products array from the page
  // ----------------------------------------
  const getProfileRecommendations = (products) => {
    if (!profile) return []
    return getRecommendations(products, profile)
  }

  // ----------------------------------------
  // CHECK if profile has all required fields
  // ----------------------------------------
  const profileComplete = isProfileComplete(profile)

  const value = {
    profile,
    updateProfile,
    clearProfile,
    getProfileRecommendations,
    profileComplete
  }

  return (
    <UserProfileContext.Provider value={value}>
      {children}
    </UserProfileContext.Provider>
  )
}

// Step 3: Custom hook
export function useUserProfile() {
  const context = useContext(UserProfileContext)
  if (!context) {
    throw new Error('useUserProfile must be used inside UserProfileProvider')
  }
  return context
}