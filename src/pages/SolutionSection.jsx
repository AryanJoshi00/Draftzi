import React from "react";
import { Zap, Lock, Calendar, LayoutDashboard } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import "./SolutionSection.css";
import documentsPreview from "../assets/images/documents-preview.webp";

export default function SolutionSection() {
  const [ref, isVisible] = useScrollAnimation({
    threshold: 0.1,
    stagger: true,
    staggerDelay: 150
  });

  return (
    <section className="solution-section" ref={ref}>
      <div className={`solution-container ${isVisible ? 'animate-in' : ''}`}>
        <div className="solution-header stagger-item">
          <h2 className="solution-title">
            Draftzi turns Draft Hard into Draft Smart
          </h2>
          <p className="solution-subtitle">
            Guided questions, saved clients and deadlines in one place
          </p>
        </div>

        <div className="solution-grid">
          <div className="solution-features">
            <div className="feature-card stagger-item">
              <div className="feature-icon">
                <Zap size={24} />
              </div>
              <h3 className="feature-title">Guided Drafting</h3>
              <p className="feature-text">
                NDAs, rent agreements, notices, offer letters and more, built from your answers.
              </p>
            </div>

            <div className="feature-card stagger-item">
              <div className="feature-icon">
                <Lock size={24} />
              </div>
              <h3 className="feature-title">Client Vault</h3>
              <p className="feature-text">
                Save a client once and their name and address fill in when you draft.
              </p>
            </div>

            <div className="feature-card stagger-item">
              <div className="feature-icon">
                <Calendar size={24} />
              </div>
              <h3 className="feature-title">Compliance Calendar</h3>
              <p className="feature-text">
                Add deadlines per client and see what is due in the next two weeks.
              </p>
            </div>

            <div className="feature-card stagger-item">
              <div className="feature-icon">
                <LayoutDashboard size={24} />
              </div>
              <h3 className="feature-title">Smart Dashboard</h3>
              <p className="feature-text">
                See your clients, drafts and upcoming deadlines at a glance.
              </p>
            </div>
          </div>

          {/* Dashboard Screenshot */}
          <div className="solution-visual stagger-item">
            <div className="dashboard-screenshot">
              <img src={documentsPreview} width="1741" height="1064" loading="lazy" alt="Documents list with the status of each draft" style={{ width: "100%", height: "auto" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
