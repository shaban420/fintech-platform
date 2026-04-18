// src/components/LoadingSpinner.jsx
function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading-state">
      <div className="loading-spinner" />
      <p style={{ color: 'var(--white-dim)', fontSize: '0.9rem' }}>
        {message}
      </p>
    </div>
  )
}

export default LoadingSpinner