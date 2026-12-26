import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { loadProfile } from "../lib/store";
import { useEscape } from "../hooks/useEscape";
import "../styles/Navbar.css";

const LINKS = [
  ["/", "Home"],
  ["/features", "Features"],
  ["/pricing", "Pricing"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

const APP_PAGES = [
  "/dashboard", "/client-vault", "/documents-overview", "/compliance-calendar", "/notifications",
  "/profile-settings", "/upgrade-plan", "/account-settings", "/help", "/drafting",
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  useEscape(isMenuOpen, closeMenu);

  const inApp = APP_PAGES.includes(pathname);
  const [authPath, authLabel] = inApp || loadProfile() ? ["/dashboard", "Dashboard"] : ["/signup", "Login"];
  const showAuth = pathname !== authPath;

  const renderLinks = (className) =>
    LINKS.map(([path, label]) => (
      <Link
        key={path}
        to={path}
        className={`${className} ${pathname === path ? "active" : ""}`}
        aria-current={pathname === path ? "page" : undefined}
        onClick={closeMenu}
      >
        {label}
      </Link>
    ));

  return (
    <nav className="navbar" aria-label="Main">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <div className="navbar-icon">
            <img src="/logo.png" alt="" className="navbar-logo-img" />
          </div>
          <span>Draftzi</span>
        </Link>

        <div className="navbar-links">{renderLinks("nav-link")}</div>

        {showAuth && (
          <div className="navbar-auth">
            <Link className="auth-btn login-btn" to={authPath}>{authLabel}</Link>
          </div>
        )}

        <button
          className="mobile-menu-btn"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className={`hamburger ${isMenuOpen ? "open" : ""}`}></span>
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        {renderLinks("mobile-nav-link")}
        {showAuth && (
          <div className="mobile-auth">
            <Link className="auth-btn login-btn" to={authPath} onClick={closeMenu}>{authLabel}</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
