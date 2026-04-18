// src/components/ErrorBanner.jsx
// Shows a dismissible warning banner at top of page
function ErrorBanner({ message, onDismiss }) {
  if (!message) return null

  return (
    <div style={{
      background: 'rgba(192,57,43,0.15)',
      border: '1px solid var(--red-accent)',
      borderRadius: 'var(--radius-sm)',
      padding: '0.7rem 1.2rem',
      marginBottom: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '0.85rem',
      color: 'var(--red-accent)'
    }}>
      <span>⚠️ {message}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--red-accent)',
            cursor: 'pointer',
            fontSize: '1rem',
            padding: '0 0.3rem'
          }}
        >
          ✕
        </button>
      )}
    </div>
  )
}

export default ErrorBanner