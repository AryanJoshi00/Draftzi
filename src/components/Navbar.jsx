import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signOut, userProfile, isConfigured } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogoClick = () => {
    navigate("/");
    setIsMenuOpen(false);
  };

  const handleNavClick = (path) => {
    navigate(path);
    setIsMenuOpen(false);
    setIsProfileMenuOpen(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    setIsProfileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={handleLogoClick}>
          <div className="navbar-icon">
            <img src="/logo.png" alt="Draftzi logo" className="navbar-logo-img" />
          </div>
          <span>Draftzi</span>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          <a
            href="#"
            className={`nav-link ${isActive("/") ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              const hasAccount = isConfigured ? !!user : !!localStorage.getItem('userProfile');
              handleNavClick(hasAccount ? "/dashboard" : "/");
            }}
          >
            Home
          </a>
          <a 
            href="#" 
            className={`nav-link ${isActive("/features") ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("/features");
            }}
          >
            Features
          </a>
          <a 
            href="#" 
            className={`nav-link ${isActive("/pricing") ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("/pricing");
            }}
          >
            Pricing
          </a>
          <a 
            href="#" 
            className={`nav-link ${isActive("/about") ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("/about");
            }}
          >
            About
          </a>
          <a 
            href="#" 
            className={`nav-link ${isActive("/contact") ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("/contact");
            }}
          >
            Contact
          </a>
        </div>

        {/* Auth Buttons */}
        {user ? (
          // Show user profile dropdown when authenticated
          <div className="navbar-auth">
            <div className="user-profile-dropdown">
              <button 
                className="profile-btn"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              >
                <div className="profile-avatar">
                  {userProfile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span className="profile-name">
                  {userProfile?.full_name || user?.email?.split('@')[0] || 'User'}
                </span>
              </button>
              
              {isProfileMenuOpen && (
                <div className="profile-dropdown-menu">
                  <div className="profile-dropdown-header">
                    <div className="profile-info">
                      <div className="profile-name-full">
                        {userProfile?.full_name || user?.email?.split('@')[0] || 'User'}
                      </div>
                      <div className="profile-email">{user?.email}</div>
                    </div>
                  </div>
                  <div className="profile-dropdown-divider"></div>
                  <a 
                    href="#" 
                    className="profile-dropdown-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/dashboard');
                    }}
                  >
                    Dashboard
                  </a>
                  <a 
                    href="#" 
                    className="profile-dropdown-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/profile-settings');
                    }}
                  >
                    Profile Settings
                  </a>
                  <a 
                    href="#" 
                    className="profile-dropdown-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/account-settings');
                    }}
                  >
                    Account Settings
                  </a>
                  <div className="profile-dropdown-divider"></div>
                  <button 
                    className="profile-dropdown-link sign-out-btn"
                    onClick={handleSignOut}
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          // Public pages: Login button (the dashboard pages of the demo have none)
          !["/dashboard","/client-vault","/documents-overview","/pending-documents","/compliance-calendar","/notifications","/profile-settings","/upgrade-plan","/account-settings","/help"].includes(location.pathname) && (
            <div className="navbar-auth">
              <button
                className="auth-btn login-btn"
                onClick={() => handleNavClick(isConfigured ? "/login" : "/signup")}
              >
                Login
              </button>
            </div>
          )
        )}

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className={`hamburger ${isMenuOpen ? "open" : ""}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        <a
          href="#"
          className={`mobile-nav-link ${isActive("/") ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/");
          }}
        >
          Home
        </a>
        <a 
          href="#" 
          className={`mobile-nav-link ${isActive("/features") ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/features");
          }}
        >
          Features
        </a>
        <a 
          href="#" 
          className={`mobile-nav-link ${isActive("/pricing") ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/pricing");
          }}
        >
          Pricing
        </a>
        <a 
          href="#" 
          className={`mobile-nav-link ${isActive("/about") ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/about");
          }}
        >
          About
        </a>
        <a 
          href="#" 
          className={`mobile-nav-link ${isActive("/contact") ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/contact");
          }}
        >
          Contact
        </a>
        
        {/* Mobile Auth */}
        {user ? (
          <div className="mobile-auth">
            <div className="mobile-user-info">
              <div className="mobile-profile-avatar">
                {userProfile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="mobile-profile-details">
                <div className="mobile-profile-name">
                  {userProfile?.full_name || user?.email?.split('@')[0] || 'User'}
                </div>
                <div className="mobile-profile-email">{user?.email}</div>
              </div>
            </div>
            <div className="mobile-auth-links">
              <a 
                href="#" 
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/dashboard');
                }}
              >
                Dashboard
              </a>
              <a 
                href="#" 
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/profile-settings');
                }}
              >
                Settings
              </a>
              <button 
                className="mobile-sign-out-btn"
                onClick={handleSignOut}
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="mobile-auth">
            <button
              className="auth-btn login-btn"
              onClick={() => handleNavClick(isConfigured ? "/login" : "/signup")}
            >
              Login
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
