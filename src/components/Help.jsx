import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "../styles/MenuOptionPages.css";

const FAQS = [
  ["How do I draft a document?", "Open the dashboard, choose Documents Generated, then Draft New Document. Pick a type and answer the questions."],
  ["How do I edit or download a draft?", "Open Documents Overview and use the buttons beside the document. Downloads open in Word."],
  ["How do I draft for an existing client?", "In Client Vault, choose Draft New Document on the client. Their name and address are filled in for you."],
  ["Where is my data kept?", "Only in this browser. Clearing your site data removes it, and it does not appear on other devices."],
  ["Is this legal advice?", "No. Draftzi is a student project. Have a lawyer review any document before you sign it."],
];

export default function Help() {
  const navigate = useNavigate();
  return (
    <div className="mop-page">
      <div className="mop-container">
        <div className="mop-layout">
          <main className="mop-main" style={{width:'100%'}}>
            <div className="mop-topbar">
              <button className="back-btn" onClick={() => navigate("/dashboard")}><FaArrowLeft /> Back to Dashboard</button>
              <button className="back-btn next-btn" onClick={() => navigate('/notifications')}>Go to Notifications</button>
            </div>
            <div className="mop-header">
              <div>
                <h1 className="mop-title" style={{margin:0}}>Help</h1>
                <p className="mop-subtitle" style={{margin:0}}>FAQs and Support</p>
              </div>
            </div>
            <div className="deadlines-grid">
              {FAQS.map(([question, answer]) => (
                <div className="deadline-card" key={question}>
                  <div className="deadline-header"><div className="deadline-title-section"><h2 className="deadline-title">{question}</h2></div></div>
                  <div className="deadline-details"><div className="detail-row">{answer}</div></div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}


