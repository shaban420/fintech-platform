// src/components/ErrorBoundary.jsx
// Catches JavaScript errors anywhere in the component tree
// Shows a fallback UI instead of crashing the whole app
import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  // Called when a child component throws an error
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center',
          background: 'var(--bg-primary)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
          <h2 style={{
            color: 'var(--white)',
            fontFamily: 'var(--font-heading)',
            marginBottom: '0.8rem'
          }}>
            Something Went Wrong
          </h2>
          <p style={{
            color: 'var(--white-dim)',
            fontSize: '0.9rem',
            marginBottom: '2rem',
            maxWidth: '400px'
          }}>
            An unexpected error occurred. Please refresh the page to try again.
          </p>
          <button
            className="btn btn-gold"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary