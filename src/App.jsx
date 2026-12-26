import React, { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/global.css";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import ClientVault from "./components/ClientVault";
import DocumentsOverview from "./components/DocumentsOverview";
import ComplianceCalendar from "./components/ComplianceCalendar";
import Notifications from "./components/Notifications";
import ProfileSettings from "./components/ProfileSettings";
import UpgradePlan from "./components/UpgradePlan";
import AccountSettings from "./components/AccountSettings";
import Help from "./components/Help";
import "./styles/DraftingPage.css"; // stays here so the stylesheet order does not change
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import RouteEffects from "./components/RouteEffects";

const loadDrafting = () => import("./components/DraftingPage");
const DraftingPage = lazy(loadDrafting);

function HomePage() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content">
        <LandingPage />
      </main>
    </div>
  );
}

function SignupPage() {
  return (
    <div className="signup-page-wrapper">
      <Navbar />
      <main className="page-main"><Signup /></main>
    </div>
  );
}

function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="page-main"><Dashboard /></main>
    </>
  );
}

function ClientVaultPage() {
  return (
    <div className="client-vault-page">
      <Navbar />
      <main className="page-main"><ClientVault /></main>
    </div>
  );
}

function DocumentsOverviewPage() {
  return (
    <div className="documents-overview-page">
      <Navbar />
      <main className="page-main"><DocumentsOverview /></main>
    </div>
  );
}


function ComplianceCalendarPage() {
  return (
    <div className="compliance-calendar-page">
      <Navbar />
      <main className="page-main"><ComplianceCalendar /></main>
    </div>
  );
}

function App() {
  // Fetch the drafting page once the first page has settled, so opening it is instant
  useEffect(() => {
    const timer = setTimeout(() => loadDrafting().catch(() => {}), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/client-vault" element={<ClientVaultPage />} />
        <Route path="/documents-overview" element={<DocumentsOverviewPage />} />
        <Route
          path="/compliance-calendar"
          element={<ComplianceCalendarPage />}
        />
        <Route path="/notifications" element={<div className="client-vault-page"><Navbar /><Notifications /></div>} />
        <Route path="/profile-settings" element={<div className="client-vault-page"><Navbar /><ProfileSettings /></div>} />
        <Route path="/upgrade-plan" element={<div className="client-vault-page"><Navbar /><UpgradePlan /></div>} />
        <Route path="/account-settings" element={<div className="client-vault-page"><Navbar /><AccountSettings /></div>} />
        <Route path="/help" element={<div className="client-vault-page"><Navbar /><Help /></div>} />
        <Route path="/drafting" element={<Suspense fallback={<Navbar />}><DraftingPage /></Suspense>} />
        <Route path="/features" element={<div className="app-wrapper"><Navbar /><main className="page-main"><Features /></main></div>} />
        <Route path="/pricing" element={<div className="app-wrapper"><Navbar /><main className="page-main"><Pricing /></main></div>} />
        <Route path="/about" element={<div className="app-wrapper"><Navbar /><main className="page-main"><About /></main></div>} />
        <Route path="/contact" element={<div className="app-wrapper"><Navbar /><main className="page-main"><Contact /></main></div>} />
        <Route path="*" element={<div className="app-wrapper"><Navbar /><NotFound /></div>} />
      </Routes>
    </Router>
  );
}

export default App;
