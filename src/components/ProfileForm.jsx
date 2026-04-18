// src/components/ProfileForm.jsx

// Initial empty profile state
// Export so other components can use the same structure
export const emptyProfile = {
  riskTolerance: '',
  investmentHorizon: '',
  monthlyCapacity: '',
  liquidityPreference: '',
  investmentGoal: ''
}

function ProfileForm({ profile, onChange, onSubmit, errors }) {

  return (
    <form className="profile-form" onSubmit={onSubmit}>

      {/* FIELD 1: Risk Tolerance */}
      <div className="form-group">
        <label>Risk Tolerance</label>
        <div className="radio-group">

          {[
            { value: 'conservative', label: 'Conservative', desc: 'I want to protect my money. Low returns are fine.' },
            { value: 'moderate', label: 'Moderate', desc: 'I can handle some risk for better returns.' },
            { value: 'aggressive', label: 'Aggressive', desc: 'I want maximum returns and accept high risk.' }
          ].map(option => (
            <label
              key={option.value}
              className={`radio-option ${profile.riskTolerance === option.value ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="riskTolerance"
                value={option.value}
                checked={profile.riskTolerance === option.value}
                onChange={e => onChange({ ...profile, riskTolerance: e.target.value })}
              />
              <div>
                <div className="radio-option-text" style={{ fontWeight: 600 }}>
                  {option.label}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--white-dim)' }}>
                  {option.desc}
                </div>
              </div>
            </label>
          ))}

        </div>
        {errors.riskTolerance && (
          <div className="form-error">{errors.riskTolerance}</div>
        )}
      </div>

      {/* FIELD 2: Investment Horizon */}
      <div className="form-group">
        <label>Investment Horizon</label>
        <div className="radio-group">

          {[
            { value: 'short', label: 'Short Term', desc: '1–2 years. I need access to funds soon.' },
            { value: 'medium', label: 'Medium Term', desc: '3–5 years. I can wait for steady growth.' },
            { value: 'long', label: 'Long Term', desc: '5+ years. I am investing for the future.' }
          ].map(option => (
            <label
              key={option.value}
              className={`radio-option ${profile.investmentHorizon === option.value ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="investmentHorizon"
                value={option.value}
                checked={profile.investmentHorizon === option.value}
                onChange={e => onChange({ ...profile, investmentHorizon: e.target.value })}
              />
              <div>
                <div className="radio-option-text" style={{ fontWeight: 600 }}>
                  {option.label}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--white-dim)' }}>
                  {option.desc}
                </div>
              </div>
            </label>
          ))}

        </div>
        {errors.investmentHorizon && (
          <div className="form-error">{errors.investmentHorizon}</div>
        )}
      </div>

      {/* FIELD 3: Monthly Investment Capacity */}
      <div className="form-group">
        <label>Monthly Investment Capacity (PKR)</label>
        <input
          type="number"
          min="1000"
          step="1000"
          placeholder="e.g. 50000"
          value={profile.monthlyCapacity}
          onChange={e => onChange({ ...profile, monthlyCapacity: e.target.value })}
        />
        {errors.monthlyCapacity && (
          <div className="form-error">{errors.monthlyCapacity}</div>
        )}
      </div>

      {/* FIELD 4: Liquidity Preference */}
      <div className="form-group">
        <label>Liquidity Preference</label>
        <div className="radio-group">

          {[
            { value: 'easy', label: 'Need Quick Access', desc: 'I may need my money anytime.' },
            { value: 'moderate', label: 'Some Flexibility', desc: 'I can wait a few days to access funds.' },
            { value: 'locked', label: 'Can Lock Funds', desc: 'I do not need this money for a long time.' }
          ].map(option => (
            <label
              key={option.value}
              className={`radio-option ${profile.liquidityPreference === option.value ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="liquidityPreference"
                value={option.value}
                checked={profile.liquidityPreference === option.value}
                onChange={e => onChange({ ...profile, liquidityPreference: e.target.value })}
              />
              <div>
                <div className="radio-option-text" style={{ fontWeight: 600 }}>
                  {option.label}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--white-dim)' }}>
                  {option.desc}
                </div>
              </div>
            </label>
          ))}

        </div>
        {errors.liquidityPreference && (
          <div className="form-error">{errors.liquidityPreference}</div>
        )}
      </div>

      {/* FIELD 5: Investment Goal */}
      <div className="form-group">
        <label>Investment Goal</label>
        <select
          value={profile.investmentGoal}
          onChange={e => onChange({ ...profile, investmentGoal: e.target.value })}
        >
          <option value="">-- Select a goal --</option>
          <option value="wealth">Wealth Building</option>
          <option value="retirement">Retirement Planning</option>
          <option value="emergency">Emergency Fund</option>
          <option value="purchase">Specific Purchase</option>
        </select>
        {errors.investmentGoal && (
          <div className="form-error">{errors.investmentGoal}</div>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-gold"
        style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', justifyContent: 'center' }}
      >
        Save Profile
      </button>

    </form>
  )
}

export default ProfileForm