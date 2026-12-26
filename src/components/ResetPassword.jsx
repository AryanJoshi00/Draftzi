import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import '../styles/Auth.css'

// Opened from the password reset email; Supabase signs the user in from that link.
export default function ResetPassword() {
  const { user, loading, updatePassword } = useAuth()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password.length < 6) return setError('Password must be at least 6 characters')
    if (password !== confirm) return setError('Passwords do not match')
    const { error: updateError } = await updatePassword(password)
    if (updateError) return setError(updateError.message)
    setError('')
    setDone(true)
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Choose a New Password</h1>
        </div>
        {done ? (
          <p>Your password has been changed. <Link className="auth-link" to="/dashboard">Go to dashboard</Link></p>
        ) : !loading && !user ? (
          <p>This reset link is invalid or has expired. <Link className="auth-link" to="/forgot-password">Send a new one</Link></p>
        ) : (
          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <div className="error-banner">{error}</div>}
            <div className="form-group">
              <div className="input-container">
                <input type="password" aria-label="New password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <div className="input-container">
                <input type="password" aria-label="Confirm new password" placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
              </div>
            </div>
            <button type="submit" className="auth-submit-btn" disabled={loading}>Save Password</button>
          </form>
        )}
      </div>
    </div>
  )
}
