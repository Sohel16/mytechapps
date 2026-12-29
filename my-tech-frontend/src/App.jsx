import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import SignupForm from './components/SignupForm'
import LoginForm from './components/LoginForm'
import ForgotPasswordForm from './components/ForgotPasswordForm'
import ResetPasswordForm from './components/ResetPasswordForm'
import FeedbackForm from './components/FeedbackForm'
import TechnologyPage from './components/TechnologyPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/forgot-password" element={<ForgotPasswordForm />} />
        <Route path="/reset-password" element={<ResetPasswordForm />} />
        <Route path="/feedback" element={<FeedbackForm />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/technologies/:technologyId/:topicId?" element={<TechnologyPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
