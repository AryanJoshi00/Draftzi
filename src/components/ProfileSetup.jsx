import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { FaUser, FaBriefcase, FaBuilding, FaPhone } from 'react-icons/fa'
import '../styles/Auth.css'

const ProfileSetup = () => {
  const navigate = useNavigate()
  const { user, createUserProfile } = useAuth()
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  
  const [formData, setFormData] = useState({
    full_name: '',
    user_type: '',
    industry: '',
    custom_industry: '',
    company_name: '',
    phone_number: '',
    marketing_emails: false
  })

  const userTypes = [
    { value: 'lawyer', label: 'Lawyer' },
    { value: 'hr_manager', label: 'HR Manager' },
    { value: 'corporate', label: 'Corporate Professional' }
  ]

  const industries = {
    lawyer: [
      { value: 'criminal', label: 'Criminal Law' },
      { value: 'civil', label: 'Civil Law' },
      { value: 'corporate', label: 'Corporate Law' },
      { value: 'family', label: 'Family Law' },
      { value: 'immigration', label: 'Immigration Law' },
      { value: 'other', label: 'Other' }
    ],
    hr_manager: [
      { value: 'technology', label: 'Technology' },
      { value: 'retail', label: 'Retail' },
      { value: 'real_estate', label: 'Real Estate' },
      { value: 'manufacturing', label: 'Manufacturing' },
      { value: 'healthcare', label: 'Healthcare' },
      { value: 'hospitality', label: 'Hospitality' },
      { value: 'finance', label: 'Finance' },
      { value: 'other', label: 'Other' }
    ],
    corporate: [
      { value: 'chartered_accountant', label: 'Chartered Accountant' },
      { value: 'company_secretary', label: 'Company Secretary' },
      { value: 'compliance_officer', label: 'Compliance Officer' },
      { value: 'legal_counsel', label: 'Legal Counsel' },
      { value: 'other', label: 'Other' }
    ]
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // Clear related errors
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }

    // Clear custom industry when industry changes
    if (name === 'industry' && value !== 'other') {
      setFormData(prev => ({
        ...prev,
        custom_industry: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required'
    }

    if (!formData.user_type) {
      newErrors.user_type = 'Please select your profession'
    }

    if (formData.industry === 'other' && !formData.custom_industry.trim()) {
      newErrors.custom_industry = 'Please specify your industry'
    }

    if (formData.phone_number && !/^\+?[\d\s\-\(\)]+$/.test(formData.phone_number)) {
      newErrors.phone_number = 'Please enter a valid phone number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)

    const profileData = {
      full_name: formData.full_name,
      user_type: formData.user_type,
      industry: formData.industry === 'other' ? formData.custom_industry : formData.industry,
      company_name: formData.company_name || null,
      phone_number: formData.phone_number || null,
      marketing_emails: formData.marketing_emails,
      profile_completed: true
    }

    const { error } = await createUserProfile(profileData)

    if (error) {
      setErrors({ submit: error.message })
    } else {
      navigate('/dashboard')
    }

    setLoading(false)
  }

  const handleSkip = () => {
    navigate('/dashboard')
  }

  return (
    <div className="auth-container">
      <div className="profile-setup-container">
        <div className="profile-setup-header">
          <h1>Complete Your Profile</h1>
          <p>Help us personalize your Draftzi experience</p>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          {errors.submit && (
            <div className="error-banner">
              {errors.submit}
            </div>
          )}

          <div className="form-section">
            <h3>Basic Information</h3>
            
            <div className="form-group">
              <div className="input-container">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  name="full_name"
                  placeholder="Full Name *"
                  value={formData.full_name}
                  onChange={handleChange}
                  className={errors.full_name ? 'error' : ''}
                  disabled={loading}
                />
              </div>
              {errors.full_name && (
                <div className="error-message">{errors.full_name}</div>
              )}
            </div>

            <div className="form-group">
              <div className="select-container">
                <FaBriefcase className="input-icon" />
                <select
                  name="user_type"
                  value={formData.user_type}
                  onChange={handleChange}
                  className={errors.user_type ? 'error' : ''}
                  disabled={loading}
                >
                  <option value="">Select your profession *</option>
                  {userTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
              {errors.user_type && (
                <div className="error-message">{errors.user_type}</div>
              )}
            </div>

            {formData.user_type && industries[formData.user_type] && (
              <div className="form-group">
                <div className="select-container">
                  <FaBriefcase className="input-icon" />
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    disabled={loading}
                  >
                    <option value="">Select specialization (optional)</option>
                    {industries[formData.user_type].map(industry => (
                      <option key={industry.value} value={industry.value}>
                        {industry.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {formData.industry === 'other' && (
              <div className="form-group">
                <div className="input-container">
                  <FaBriefcase className="input-icon" />
                  <input
                    type="text"
                    name="custom_industry"
                    placeholder="Please specify your specialization *"
                    value={formData.custom_industry}
                    onChange={handleChange}
                    className={errors.custom_industry ? 'error' : ''}
                    disabled={loading}
                  />
                </div>
                {errors.custom_industry && (
                  <div className="error-message">{errors.custom_industry}</div>
                )}
              </div>
            )}
          </div>

          <div className="form-section">
            <h3>Additional Information</h3>
            
            <div className="form-row">
              <div className="form-group">
                <div className="input-container">
                  <FaBuilding className="input-icon" />
                  <input
                    type="text"
                    name="company_name"
                    placeholder="Company/Firm Name (optional)"
                    value={formData.company_name}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="input-container">
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    name="phone_number"
                    placeholder="Phone Number (optional)"
                    value={formData.phone_number}
                    onChange={handleChange}
                    className={errors.phone_number ? 'error' : ''}
                    disabled={loading}
                  />
                </div>
                {errors.phone_number && (
                  <div className="error-message">{errors.phone_number}</div>
                )}
              </div>
            </div>

            <div className="checkbox-group">
              <input
                type="checkbox"
                id="marketing_emails"
                name="marketing_emails"
                checked={formData.marketing_emails}
                onChange={handleChange}
                disabled={loading}
              />
              <label htmlFor="marketing_emails">
                I'd like to receive updates about new features and legal industry insights
              </label>
            </div>
          </div>

          <div className="form-footer">
            <button
              type="button"
              onClick={handleSkip}
              className="skip-link"
              disabled={loading}
            >
              Skip for now
            </button>
            
            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
              style={{ width: 'auto', padding: '12px 30px' }}
            >
              {loading ? 'Saving...' : 'Complete Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProfileSetup