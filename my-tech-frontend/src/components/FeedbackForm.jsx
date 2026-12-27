import { useState } from 'react'
import { Link } from 'react-router-dom'
import { API_BASE_URL } from '../config/api'
import '../styles/Feedback.css'

function FeedbackForm() {
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  // Check if user is logged in
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      if (token) {
        // Logged in user
        const response = await fetch(`${API_BASE_URL}/api/feedback`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ message })
        })

        const data = await response.json()

        if (data.success) {
          setMessage('')
          setSuccess(true)
          setTimeout(() => setSuccess(false), 3000)
        } else {
          setError(data.message || 'Error submitting feedback')
        }
      } else {
        // Guest user
        const response = await fetch(`${API_BASE_URL}/api/feedback/guest`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, message })
        })

        const data = await response.json()

        if (data.success) {
          setMessage('')
          setEmail('')
          setSuccess(true)
          setTimeout(() => setSuccess(false), 3000)
        } else {
          setError(data.message || 'Error submitting feedback')
        }
      }
    } catch (err) {
      setError('Error submitting feedback. Please check if backend is running.')
      console.error('Feedback error:', err)
    }

    setLoading(false)
  }

  return (
    <div className="feedback-page">
      <header className="feedback-header">
        <Link to="/" className="back-link">← Back to Home</Link>
      </header>

      <div className="feedback-container">
        <h2>Share Your Feedback</h2>
        <p>Tell us what you think about our platform!</p>

        {success && <div className="success-message">✅ Feedback submitted! Thank you!</div>}
        {error && <div className="error-message">❌ {error}</div>}

        <form onSubmit={handleSubmit}>
          {!token && (
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
                disabled={loading}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="message">Your Feedback</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Share your thoughts, suggestions, or issues..."
              rows="6"
              disabled={loading}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>

        {token && (
          <p className="logged-in-info">
            Submitting as: <strong>{user.name || user.email}</strong> | 
            <Link to="/dashboard" className="dashboard-link">Go to Dashboard</Link>
          </p>
        )}

        {!token && (
          <p className="login-suggestion">
            <Link to="/login">Login</Link> to submit feedback faster!
          </p>
        )}
      </div>
    </div>
  )
}

export default FeedbackForm
