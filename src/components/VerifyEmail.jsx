import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../config/supabase'
import { FaEnvelope, FaCheckCircle } from 'react-icons/fa'
import '../styles/Auth.css'

const VerifyEmail = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [resending, setResending] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  
  const email = location.state?.email || ''
  const userMetadata = location.state?.userMetadata || {}

  useEffect(() => {
    if (!email) {
      navigate('/signup')
      return
    }

    // Listen for auth state changes (when user confirms email)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          // User has confirmed their email and is now signed in
          navigate('/profile-setup')
        }
      }
    )

    return () => subscription?.unsubscribe()
  }, [email, navigate])

  const handleResendEmail = async () => {
    if (resending) return

    setResending(true)
    setError('')
    setMessage('')

    const { error: resendError } = await supabase.auth.resend({
      type: 'signup',
      email: email
    })

    if (resendError) {
      setError(resendError.message)
    } else {
      setMessage('Verification email sent! Please check your inbox.')
    }

    setResending(false)
  }

  if (!email) {
    return null
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div style={{ fontSize: '48px', color: '#667eea', marginBottom: '20px' }}>
            <FaEnvelope />
          </div>
          <h1>Check Your Email</h1>
          <p>We've sent a verification link to <strong>{email}</strong></p>
        </div>

        <div className="verification-content">
          {error && (
            <div className="error-banner">
              {error}
            </div>
          )}
          
          {message && (
            <div className="success-banner">
              <FaCheckCircle style={{ marginRight: '8px' }} />
              {message}
            </div>
          )}

          <div className="verification-instructions">
            <p>Please click the verification link in your email to activate your account.</p>
            <p>Can't find the email? Check your spam folder.</p>
          </div>

          <button
            onClick={handleResendEmail}
            className="auth-submit-btn"
            disabled={resending}
            style={{ marginTop: '20px' }}
          >
            {resending ? 'Sending...' : 'Resend Verification Email'}
          </button>
        </div>

        <div className="auth-footer">
          <p>
            Wrong email address?{' '}
            <Link to="/signup" className="auth-link">
              Sign up again
            </Link>
          </p>
          <p>
            Already verified?{' '}
            <Link to="/login" className="auth-link">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default VerifyEmail