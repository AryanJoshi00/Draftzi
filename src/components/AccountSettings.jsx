import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { loadProfile, saveProfile } from "../lib/store";
import "../styles/MenuOptionPages.css";

export default function AccountSettings() {
  const navigate = useNavigate();
  const stored = loadProfile() || {};
  const [email, setEmail] = useState(stored.email || "");
  const [phone, setPhone] = useState(stored.phone || "");
  const handleSave = () => {
    const next = { ...stored, email, phone };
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
              <button className="back-btn next-btn" onClick={() => navigate('/help')}>Go to Help</button>
            </div>
            <div className="mop-header">
              <div>
                <h1 className="mop-title" style={{margin:0}}>Account Settings</h1>
                <p className="mop-subtitle" style={{margin:0}}>Your contact details, saved in this browser</p>
              </div>
            </div>
            <form className="mop-grid" onSubmit={(e)=>{e.preventDefault();handleSave();}}>
              <div className="mop-section">
                <div className="mop-row"><label htmlFor="account-email">Email</label><input id="account-email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} /></div>
                <div className="mop-row"><label htmlFor="account-phone">Phone</label><input id="account-phone" value={phone} onChange={(e)=>setPhone(e.target.value)} /></div>
                <div className="mop-actions"><button className="back-btn" type="submit">Save</button></div>
              </div>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}

