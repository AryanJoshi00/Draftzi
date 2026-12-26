import React from "react";
import { FaBell, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { loadDeadlines } from "../lib/store";
import { daysUntil, describeDue, formatLongDate } from "../lib/dates";
import "../styles/MenuOptionPages.css";

export default function Notifications() {
  const navigate = useNavigate();
  const items = loadDeadlines()
    .filter((d) => daysUntil(d.date) <= 14)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="mop-page">
      <div className="mop-container">
        <div className="mop-layout">
          <main className="mop-main" style={{width:'100%'}}>
            <div className="mop-topbar">
              <button className="back-btn" onClick={() => navigate('/dashboard')}><FaArrowLeft /> Back to Dashboard</button>
              <button className="back-btn next-btn" onClick={() => navigate('/profile-settings')}>Go to Profile Settings</button>
            </div>
            <div className="mop-header">
              <div>
                <h1 className="mop-title" style={{margin:0}}>Notifications</h1>
                <p className="mop-subtitle" style={{margin:0}}>Overdue deadlines and those due in the next 14 days</p>
              </div>
            </div>

        <div className="client-stats" style={{ marginBottom: "1rem" }}>
          <div className="stat-card">
            <div className="stat-icon"><FaBell /></div>
            <div className="stat-content">
              <p className="stat-name">Total Alerts</p>
              <p className="stat-number">{items.length}</p>
            </div>
          </div>
        </div>

        <div className="deadlines-grid">
          {items.length === 0 && <p>Nothing due in the next 14 days.</p>}
          {items.map((n) => (
            <div key={n.id} className={`deadline-card ${daysUntil(n.date) < 0 ? 'overdue' : daysUntil(n.date) <= 3 ? 'urgent' : ''}`}>
              <div className="deadline-header">
                <div className="deadline-title-section">
                  <h2 className="deadline-title">{n.type} - {n.client}</h2>
                </div>
              </div>
              <div className="deadline-details">
                <div className="detail-row"><span>{formatLongDate(n.date)} ({describeDue(n.date)})</span></div>
              </div>
            </div>
          ))}
        </div>
          </main>
        </div>
      </div>
    </div>
  );
}


