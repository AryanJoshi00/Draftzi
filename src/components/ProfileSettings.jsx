import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { loadProfile, saveProfile } from "../lib/store";
import "../styles/MenuOptionPages.css";

export default function ProfileSettings() {
  const navigate = useNavigate();
  const stored = loadProfile() || {};
  const [name, setName] = useState(stored.name || "");
  const [email, setEmail] = useState(stored.email || "");
  const [phone, setPhone] = useState(stored.phone || "");
  const [industry, setIndustry] = useState(stored.industry || "");
  const handleSave = () => {
    const next = { ...stored, name, email, phone, industry };
    saveProfile(next);
    navigate('/dashboard', { state: { userProfile: next } });
  };
  return (
    <div className="mop-page">
      <div className="mop-container">
        <div className="mop-layout">
          <main className="mop-main" style={{width:'100%'}}>
            <div className="mop-topbar">
              <button className="back-btn" onClick={() => navigate("/dashboard")}><FaArrowLeft /> Back to Dashboard</button>
              <button className="back-btn next-btn" onClick={() => navigate('/upgrade-plan')}>Go to Upgrade Plan</button>
            </div>
            <div className="mop-header">
              <div>
                <h1 className="mop-title" style={{margin:0}}>Profile Settings</h1>
                <p className="mop-subtitle" style={{margin:0}}>Manage your profile preferences</p>
              </div>
            </div>
        <form className="mop-grid" onSubmit={(e)=>{e.preventDefault();handleSave();}}>
          <div className="mop-section">
            <div className="mop-row"><label htmlFor="profile-name">Name</label><input id="profile-name" value={name} onChange={(e)=>setName(e.target.value)} /></div>
            <div className="mop-row"><label htmlFor="profile-email">Email</label><input id="profile-email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} /></div>
            <div className="mop-row"><label htmlFor="profile-phone">Phone</label><input id="profile-phone" value={phone} onChange={(e)=>setPhone(e.target.value)} /></div>
            <div className="mop-row"><label htmlFor="profile-industry">Industry</label><input id="profile-industry" value={industry} onChange={(e)=>setIndustry(e.target.value)} /></div>
            <div className="mop-actions"><button className="back-btn" type="submit">Save</button></div>
          </div>
        </form>
          </main>
        </div>
      </div>
    </div>
  );
}


