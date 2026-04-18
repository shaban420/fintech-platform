// src/pages/ProfilePage.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileForm, { emptyProfile } from '../components/ProfileForm'
import { useUserProfile } from '../contexts/UserProfileContext'

// Validation function
function validateProfile(profile) {
  const errors = {}

  if (!profile.riskTolerance) {
    errors.riskTolerance = 'Please select your risk tolerance'
  }
  if (!profile.investmentHorizon) {
    errors.investmentHorizon = 'Please select your investment horizon'
  }
  if (!profile.monthlyCapacity || parseInt(profile.monthlyCapacity) < 1000) {
    errors.monthlyCapacity = 'Please enter a valid amount (minimum PKR 1,000)'
  }
  if (!profile.liquidityPreference) {
    errors.liquidityPreference = 'Please select your liquidity preference'
  }
  if (!profile.investmentGoal) {
    errors.investmentGoal = 'Please select your investment goal'
  }

  return errors
}

function ProfilePage() {
  const navigate = useNavigate()

  // Get profile state and actions from context
  const { profile: savedProfile, updateProfile, clearProfile } = useUserProfile()

  const [profile, setProfile] = useState(savedProfile || emptyProfile)
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const hasExistingProfile = !!savedProfile

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validateProfile(profile)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})

    // Save through context (handles localStorage too)
    updateProfile(profile)

    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleClearProfile = () => {
    clearProfile()
    setProfile(emptyProfile)
    setSaved(false)
  }

  return (
    <div className="page-wrapper">

      <div className="page-header">
        <h1>Your Financial <span>Profile</span></h1>
        <p>Tell us about your goals so we can recommend the right products for you</p>
      </div>

      <div className="profile-page">

        {/* Success message */}
        {saved && (
          <div style={{
            background: 'rgba(39,174,96,0.15)',
            border: '1px solid var(--risk-low)',
            color: 'var(--risk-low)',
            padding: '0.8rem 1.2rem',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem',
            fontSize: '0.9rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>✓ Profile saved! Head to Recommendations to see your matches.</span>
            <button
              className="btn btn-outline"
              style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }}
              onClick={() => navigate('/recommendations')}
            >
              View Recommendations →
            </button>
          </div>
        )}

        {/* Profile Form */}
        <ProfileForm
          profile={profile}
          onChange={setProfile}
          onSubmit={handleSubmit}
          errors={errors}
        />

        {/* Current Saved Profile Preview */}
        {hasExistingProfile && (
          <div className="profile-preview">
            <h3>📋 Current Saved Profile</h3>
            <div className="profile-preview-grid">
              <div className="profile-preview-item">
                <span>Risk Tolerance</span>
                {savedProfile.riskTolerance || '—'}
              </div>
              <div className="profile-preview-item">
                <span>Investment Horizon</span>
                {savedProfile.investmentHorizon || '—'}
              </div>
              <div className="profile-preview-item">
                <span>Monthly Capacity</span>
                PKR {parseInt(savedProfile.monthlyCapacity || 0).toLocaleString()}
              </div>
              <div className="profile-preview-item">
                <span>Liquidity Preference</span>
                {savedProfile.liquidityPreference || '—'}
              </div>
              <div className="profile-preview-item">
                <span>Investment Goal</span>
                {savedProfile.investmentGoal || '—'}
              </div>
            </div>

            <button
              className="btn btn-danger"
              style={{ marginTop: '1rem' }}
              onClick={handleClearProfile}
            >
              Clear Profile
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default ProfilePage