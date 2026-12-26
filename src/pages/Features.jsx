import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaRocket, 
  FaShieldAlt, 
  FaClock, 
  FaFileContract, 
  FaSearch, 
  FaDownload,
  FaClipboardCheck,
  FaChartLine,
  FaUsers,
  FaCheckCircle
} from "react-icons/fa";
import "../styles/Features.css";

export default function Features() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaRocket />,
      title: "Guided Drafting",
      description: "Answer one question at a time and get a draft built from your answers."
    },
    {
      icon: <FaShieldAlt />,
      title: "Private by Default",
      description: "There is no server. Your clients and documents are stored only in your own browser."
    },
    {
      icon: <FaClock />,
      title: "Save Time",
      description: "Start from a saved client and skip typing the same details again."
    },
    {
      icon: <FaFileContract />,
      title: "Built for Your Role",
      description: "Different document types for lawyers, HR managers, and CAs and company secretaries."
    },
    {
      icon: <FaSearch />,
      title: "Quick Search",
      description: "Find clients by name, phone, firm or GST number, and documents by title or client."
    },
    {
      icon: <FaDownload />,
      title: "Word Downloads",
      description: "Edit a draft on the page, then download it as a file that opens in Word."
    },
    {
      icon: <FaClipboardCheck />,
      title: "Review Status",
      description: "Mark each document as draft, in review, approved or rejected."
    },
    {
      icon: <FaChartLine />,
      title: "Dashboard",
      description: "See clients, documents and upcoming deadlines at a glance."
    },
    {
      icon: <FaUsers />,
      title: "Client Management",
      description: "Keep client details, notes and document counts in one vault."
    }
  ];

  const benefits = [
    "Free to use",
    "No account or password needed",
    "Works on phones and desktops",
    "Usable with just a keyboard",
    "Your data stays in your browser"
  ];

  return (
    <div className="features-page">
      <div className="features-hero">
        <div className="features-hero-content">
          <h1 className="features-title">Powerful Features for Legal Professionals</h1>
          <p className="features-subtitle">
            Everything you need to streamline your legal document workflow
          </p>
          <button 
            className="features-cta"
            onClick={() => navigate("/signup")}
          >
            Get Started Free
          </button>
        </div>
      </div>

      <div className="features-grid-section">
        <div className="features-container">
          <h2 className="section-title">Core Features</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="features-benefits-section">
        <div className="features-container">
          <h2 className="section-title">Why Choose Draftzi?</h2>
          <div className="benefits-list">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <FaCheckCircle className="benefit-icon" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


