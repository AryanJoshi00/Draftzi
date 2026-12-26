import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import "./Hero.css";
import heroImg from "../assets/images/hero-preview.webp";

export default function Hero() {
  const navigate = useNavigate();
  const [ref, isVisible] = useScrollAnimation({
    threshold: 0.1,
    stagger: true,
    staggerDelay: 150
  });

  const handleSignUpClick = () => {
    navigate("/signup");
  };

  return (
    <section className="hero" ref={ref}>
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-pattern"></div>
      </div>
      
      <div className={`hero-container ${isVisible ? 'animate-in' : ''}`}>
        <div className="hero-content">
          <div className="hero-badge stagger-item">
            <span className="badge-text">✨ Guided Legal Drafting</span>
          </div>
          
          <h1 className="hero-title stagger-item">
  Draft Docs the <br />
  <span className="hero-highlight">Easy Way</span>
</h1>


          <p className="hero-subtitle stagger-item">
            Answer a few questions and get a draft you can edit.<br />
            Why wrestle with a blank page when Draftzi drafts for you?
          </p>
          
          <div className="hero-actions stagger-item">
            <button className="hero-cta primary" onClick={handleSignUpClick}>
              <span>Start Drafting Free</span>
              <ArrowRight size={20} />
            </button>
            
            <button className="hero-cta secondary" onClick={() => navigate("/dashboard")}>
              <Play size={18} />
              <span>Try the Demo</span>
            </button>
          </div>
          
          <div className="hero-social-proof stagger-item">
            <p className="social-proof-text">
              Free demo. No account needed, and your data stays in your browser.
            </p>
          </div>
        </div>
        
        <div className="hero-visual stagger-item">
          {/* Hero Image */}
          <div className="hero-dashboard-screenshot">
            <img src={heroImg} width="1808" height="1280" alt="The Draftzi dashboard with a finished rent agreement in front of it" style={{ width: "100%", height: "auto" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
