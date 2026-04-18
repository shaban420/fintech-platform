// src/components/Navbar.jsx
import { NavLink } from 'react-router-dom'

function Navbar({ portfolioCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        FINTECH<span>Platform</span>
      </div>

      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'active' : ''}>
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>
            My Profile
          </NavLink>
        </li>
        <li>
          <NavLink to="/recommendations" className={({ isActive }) => isActive ? 'active' : ''}>
            Recommendations
          </NavLink>
        </li>
        <li>
          <NavLink to="/portfolio" className={({ isActive }) => isActive ? 'active' : ''}>
            Portfolio
            {portfolioCount > 0 && (
              <span className="portfolio-badge">{portfolioCount}</span>
            )}
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar