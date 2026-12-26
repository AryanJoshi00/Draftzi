import React from "react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import "../styles/Footer.css";

export default function Footer() {
  const [ref, isVisible] = useScrollAnimation({
    threshold: 0.1,
    stagger: true,
    staggerDelay: 200
  });

  return (
    <footer className="footer" ref={ref}>
      <div className={`footer-container ${isVisible ? 'animate-in' : ''}`}>
        <div className="footer-section stagger-item">
          <h3>About Draftzi</h3>
          <p>
            A guided way to draft legal, HR and compliance documents, track
            clients and keep up with deadlines.
          </p>
        </div>

        <div className="footer-section stagger-item">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/features">Features</Link>
            </li>
            <li>
              <Link to="/pricing">Pricing</Link>
            </li>
            <li>
              <Link to="/contact">Support</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section stagger-item">
          <h3>Workspace</h3>
          <ul>
            <li><Link to="/drafting">Draft a document</Link></li>
            <li><Link to="/client-vault">Client Vault</Link></li>
            <li><Link to="/compliance-calendar">Compliance Calendar</Link></li>
            <li><Link to="/help">Help</Link></li>
          </ul>
        </div>

        <div className="footer-section stagger-item">
          <h3>Contact</h3>
          <p>
            Questions about the project? <Link to="/contact">Write to the team</Link>.
          </p>
        </div>
      </div>

      <div className="footer-bottom stagger-item">
        <p>
          &copy; {new Date().getFullYear()} Draftzi. A student project; not legal advice.
        </p>
      </div>

      <div className="footer-brand stagger-item">
        <span>DRAFTZI</span>
      </div>
    </footer>
  );
}
