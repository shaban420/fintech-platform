// src/components/EmptyState.jsx
function EmptyState({ icon = '📭', title, message, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
      <h3>{title}</h3>
      {message && (
        <p style={{ marginBottom: actionLabel ? '1.5rem' : 0 }}>{message}</p>
      )}
      {actionLabel && onAction && (
        <button className="btn btn-gold" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default EmptyState