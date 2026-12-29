import { useLocation, useNavigate, Link } from 'react-router-dom'
import { technologies } from '../data/technologies'
import '../styles/LandingPage.css'

function LandingPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const isLoggedIn = Boolean(localStorage.getItem('token'))

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/', { replace: true, state: { message: 'You have been logged out.' } })
  }

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">💻</span>
            <span className="logo-text">my-tech</span>
          </div>
          <nav className="nav">
            {isLoggedIn ? <a href="#technologies">Technologies</a> : <a href="#about">About</a>}
            <Link to="/feedback">Feedback</Link>
            {isLoggedIn ? (
              <>
                <span className="nav-user">👤 {JSON.parse(localStorage.getItem('user') || '{}').name || 'User'}</span>
                <button type="button" className="nav-button" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-button">Login</Link>
                <Link to="/signup" className="nav-button">Sign Up</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {isLoggedIn ? (
        <main id="technologies" className="technologies-section">
          <div className="section-container">
            <h1 className="section-title">Featured Technologies</h1>
            <p className="section-subtitle">
              Discover the powerful tools and frameworks we use
            </p>

            <div className="cards-grid">
              {technologies.map((tech) => (
                <Link
                  key={tech.id}
                  to={`/technologies/${tech.id}/${tech.defaultTopicId || tech.topics[0].id}`}
                  className="technology-card"
                  style={{
                    '--card-color': tech.color,
                  }}
                >
                  <div className="card-icon">{tech.icon}</div>
                  <h2 className="card-title">{tech.name}</h2>
                  <p className="card-description">{tech.description}</p>
                  <div className="card-footer">
                    <span className="learn-more">
                      Learn More →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </main>
      ) : (
        <main id="about" className="welcome-section">
          <div className="welcome-content">
            {location.state?.message && <p className="logout-message" role="status">{location.state.message}</p>}
            <h1>Welcome to Mohammad hossain's-Tech</h1>
            <p>Explore modern technologies and build amazing applications.</p>
            <Link to="/signup" className="welcome-button">Get Started</Link>
            <p className="welcome-login">Already have an account? <Link to="/login">Log in</Link></p>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 my-tech. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
