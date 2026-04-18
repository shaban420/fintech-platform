import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/components.css'
import './styles/pages.css'
import App from './App'
import { PortfolioProvider } from './contexts/PortfolioContext'
import { UserProfileProvider } from './contexts/UserProfileContext'
import ErrorBoundary from './components/ErrorBoundary'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <UserProfileProvider>
        <PortfolioProvider>
          <App />
        </PortfolioProvider>
      </UserProfileProvider>
    </ErrorBoundary>
  </StrictMode>
)