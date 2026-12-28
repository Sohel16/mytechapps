import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/Dashboard.css'

function Dashboard() {
  const [user, setUser] = useState(null);
  const [logoutMsg, setLogoutMsg] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  useEffect(() => {
    // Check if logged in
    if (!token) {
      navigate('/login')
      return
    }

    // Get current user info
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
    if (storedUser && storedUser.email) {
      setUser(storedUser)
    }
    setLoading(false)
  }, [token, navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/', { state: { message: 'You have been logged out.' } });

  }

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="dashboard">
        <div className="loading">
          <p>Redirecting to login...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Welcome, {user.name}! 👋</h1>
          <p className="email-display">{user.email}</p>
        </div>
        <div className="header-actions">
          <Link to="/feedback" className="feedback-button">
            💬 Send Feedback
          </Link>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-grid">
          <div className="dashboard-card user-info-card">
            <h2>👤 Your Profile</h2>
            <div className="card-content">
              <div className="info-item">
                <span className="label">Name:</span>
                <span className="value">{user.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">{user.email}</span>
              </div>
              <div className="info-item">
                <span className="label">Account Status:</span>
                <span className="value">✅ Active</span>
              </div>
            </div>
          </div>

          <div className="dashboard-card features-card">
            <h2>🚀 Coming Soon</h2>
            <ul className="features-list">
              <li>📚 Browse and enroll in courses</li>
              <li>📖 Complete interactive lessons</li>
              <li>🧪 Take quizzes and test your knowledge</li>
              <li>🎓 Earn certificates on completion</li>
              <li>📊 Track your learning progress</li>
              <li>💬 Participate in community discussions</li>
            </ul>
          </div>

          <div className="dashboard-card stats-card">
            <h2>📈 Your Stats</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">0</div>
                <div className="stat-label">Courses Taken</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">0</div>
                <div className="stat-label">Lessons Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">0</div>
                <div className="stat-label">Certificates Earned</div>
              </div>
            </div>
          </div>

          <div className="dashboard-card quick-actions-card">
            <h2>⚡ Quick Actions</h2>
            <div className="actions-list">
              <Link to="/" className="action-link">
                🏠 Explore Technologies
              </Link>
              <Link to="/feedback" className="action-link">
                💬 Share Feedback
              </Link>
              <button onClick={handleLogout} className="action-link logout-link">
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="dashboard-footer">
        <p>&copy; 2024 my-tech. We're building something amazing! 🚀</p>
      </footer>
    </div>
  )
}

export default Dashboard
