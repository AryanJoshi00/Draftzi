import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "../styles/MenuOptionPages.css";

const PLANS = [
  ["Starter", "Free", "5 documents a month, basic document types and up to 10 clients."],
  ["Professional", "$29/month", "Unlimited documents and clients, all document types and the compliance calendar."],
  ["Enterprise", "Custom", "Everything in Professional, plus custom document types and setup help."],
];

export default function UpgradePlan() {
  const navigate = useNavigate();
  return (
    <div className="mop-page">
      <div className="mop-container">
        <div className="mop-layout">
          <main className="mop-main" style={{width:'100%'}}>
            <div className="mop-topbar">
              <button className="back-btn" onClick={() => navigate("/dashboard")}><FaArrowLeft /> Back to Dashboard</button>
              <button className="back-btn next-btn" onClick={() => navigate('/account-settings')}>Go to Account Settings</button>
            </div>
            <div className="mop-header">
              <div>
                <h1 className="mop-title" style={{margin:0}}>Upgrade Plan</h1>
                <p className="mop-subtitle" style={{margin:0}}>Sample plans. This is a demo, so nothing is charged and every feature is already unlocked.</p>
              </div>
            </div>
            <div className="deadlines-grid">
              {PLANS.map(([name, price, details]) => (
                <div className="deadline-card" key={name}>
                  <div className="deadline-header"><div className="deadline-title-section"><h2 className="deadline-title">{name} - {price}</h2></div></div>
                  <div className="deadline-details"><div className="detail-row">{details}</div></div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}


