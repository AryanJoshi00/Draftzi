import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import "../styles/Pricing.css";

export default function Pricing() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "Forever",
      description: "Perfect for individuals getting started",
      features: [
        "5 documents per month",
        "Basic document types",
        "Client vault (up to 10 clients)",
        "Word downloads"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional",
      price: "$29",
      period: "month",
      description: "For growing legal practices",
      features: [
        "Unlimited documents",
        "All document types",
        "Unlimited clients",
        "Compliance calendar",
        "Dashboard and charts"
      ],
      cta: "Try the Demo",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large firms and teams",
      features: [
        "Everything in Professional",
        "Custom document types",
        "Help getting set up"
      ],
      cta: "Contact Us",
      popular: false
    }
  ];

  return (
    <div className="pricing-page">
      <div className="pricing-hero">
        <div className="pricing-hero-content">
          <h1 className="pricing-title">Simple, Transparent Pricing</h1>
          <p className="pricing-subtitle">
            Sample plans for this demo. Nothing is charged, and every feature is free to try.
          </p>
        </div>
      </div>

      <div className="pricing-plans-section">
        <div className="pricing-container">
          <div className="pricing-grid">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
              >
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <div className="plan-header">
                  <h2 className="plan-name">{plan.name}</h2>
                  <div className="plan-price">
                    <span className="price">{plan.price}</span>
                    {plan.period !== "Forever" && plan.period !== "pricing" && (
                      <span className="period">/{plan.period}</span>
                    )}
                  </div>
                  <p className="plan-description">{plan.description}</p>
                </div>
                <ul className="plan-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="feature-item">
                      <FaCheck className="check-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  className={`plan-cta ${plan.popular ? 'popular-cta' : ''}`}
                  onClick={() => navigate(plan.cta === "Contact Us" ? "/contact" : "/signup")}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pricing-faq-section">
        <div className="pricing-container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Do I have to pay?</h3>
              <p>No. The plans show how pricing could look. Everything in the demo is free.</p>
            </div>
            <div className="faq-item">
              <h3>Do I need an account?</h3>
              <p>No. Tell us your name and role, or go straight to the dashboard.</p>
            </div>
            <div className="faq-item">
              <h3>Where is my data stored?</h3>
              <p>Only in your browser. Clearing your site data removes it.</p>
            </div>
            <div className="faq-item">
              <h3>Can I use the documents as they are?</h3>
              <p>Treat them as a first draft and have a lawyer review them. Draftzi does not give legal advice.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


