import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/LandingPage.css'

function LandingPage() {
  const [hoveredCard, setHoveredCard] = useState(null)
  const navigate = useNavigate()
  
  const handleGetStarted = () => {
    const token = localStorage.getItem('token')
    if (token) {
      navigate('/dashboard')
    } else {
      navigate('/signup')
    }
  }

  const technologies = [
    {
      id: 1,
      name: 'React.js',
      icon: '⚛️',
      description: 'A JavaScript library for building user interfaces with component-based architecture',
      color: '#61dafb',
    },
    {
      id: 2,
      name: 'Node.js',
      icon: '🟢',
      description: 'JavaScript runtime built on Chrome V8 engine for building scalable server-side applications',
      color: '#68a063',
    },
    {
      id: 3,
      name: 'Python',
      icon: '🐍',
      description: 'A versatile programming language for backend development, data science, and automation',
      color: '#3776ab',
    },
  ]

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
            <a href="#technologies">Technologies</a>
            <a href="#about">About</a>
            <Link to="/feedback">Feedback</Link>
            {localStorage.getItem('token') ? (
              <>
                <span className="nav-user">👤 {JSON.parse(localStorage.getItem('user') || '{}').name || 'User'}</span>
                <Link to="/dashboard" className="nav-button">Dashboard</Link>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-button">Login</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to My-Tech</h1>
          <p className="hero-subtitle">
            Explore modern technologies and build amazing applications
          </p>
          <button className="cta-button" onClick={handleGetStarted}>Get Started</button>
        </div>
      </section>

      {/* Technologies Section */}
      <section id="technologies" className="technologies-section">
        <div className="section-container">
          <h2 className="section-title">Featured Technologies</h2>
          <p className="section-subtitle">
            Discover the powerful tools and frameworks we use
          </p>

          <div className="cards-grid">
            {technologies.map((tech) => (
              <div
                key={tech.id}
                className={`technology-card ${hoveredCard === tech.id ? 'active' : ''}`}
                onMouseEnter={() => setHoveredCard(tech.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  '--card-color': tech.color,
                }}
              >
                <div className="card-icon">{tech.icon}</div>
                <h3 className="card-title">{tech.name}</h3>
                <p className="card-description">{tech.description}</p>
                <div className="card-footer">
                  <a href="#" className="learn-more">
                    Learn More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
