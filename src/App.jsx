import React, { lazy, Suspense } from "react";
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
import DraftingPage from "./components/DraftingPage";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

// Backend-only screens, downloaded only when they are used
const Login = lazy(() => import("./components/Login"));
const ForgotPassword = lazy(() => import("./components/ForgotPassword"));
const ResetPassword = lazy(() => import("./components/ResetPassword"));
const VerifyEmail = lazy(() => import("./components/VerifyEmail"));
const ProfileSetup = lazy(() => import("./components/ProfileSetup"));
const PendingDocuments = lazy(() => import("./components/PendingDocuments"));
const ComplianceCalendarWithBackend = lazy(() => import("./components/ComplianceCalendarWithBackend"));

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
      <Signup />
    </div>
  );
}

function DashboardPage() {
  return (
    <>
      <Navbar />
      <Dashboard />
    </>
  );
}

function ClientVaultPage() {
  return (
    <div className="client-vault-page">
      <Navbar />
      <ClientVault />
    </div>
  );
}

function DocumentsOverviewPage() {
  return (
    <div className="documents-overview-page">
      <Navbar />
      <DocumentsOverview />
    </div>
  );
}


function ComplianceCalendarPage() {
  const { isConfigured } = useAuth();
  return (
    <div className="compliance-calendar-page">
      <Navbar />
      {isConfigured ? <ComplianceCalendarWithBackend /> : <ComplianceCalendar />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
    <Router>
      <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/client-vault" element={<ProtectedRoute><ClientVaultPage /></ProtectedRoute>} />
        <Route path="/documents-overview" element={<ProtectedRoute><DocumentsOverviewPage /></ProtectedRoute>} />
        <Route
          path="/compliance-calendar"
          element={<ProtectedRoute><ComplianceCalendarPage /></ProtectedRoute>}
        />
        <Route path="/notifications" element={<ProtectedRoute><div className="client-vault-page"><Navbar /><Notifications /></div></ProtectedRoute>} />
        <Route path="/profile-settings" element={<ProtectedRoute><div className="client-vault-page"><Navbar /><ProfileSettings /></div></ProtectedRoute>} />
        <Route path="/upgrade-plan" element={<ProtectedRoute><div className="client-vault-page"><Navbar /><UpgradePlan /></div></ProtectedRoute>} />
        <Route path="/account-settings" element={<ProtectedRoute><div className="client-vault-page"><Navbar /><AccountSettings /></div></ProtectedRoute>} />
        <Route path="/help" element={<ProtectedRoute><div className="client-vault-page"><Navbar /><Help /></div></ProtectedRoute>} />
        <Route path="/drafting" element={<ProtectedRoute><DraftingPage /></ProtectedRoute>} />
        <Route path="/features" element={<div className="app-wrapper"><Navbar /><Features /></div>} />
        <Route path="/pricing" element={<div className="app-wrapper"><Navbar /><Pricing /></div>} />
        <Route path="/about" element={<div className="app-wrapper"><Navbar /><About /></div>} />
        <Route path="/contact" element={<div className="app-wrapper"><Navbar /><Contact /></div>} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/signup/verify-email" element={<VerifyEmail />} />
        <Route path="/profile-setup" element={<ProtectedRoute><ProfileSetup /></ProtectedRoute>} />
        <Route path="/pending-documents" element={<ProtectedRoute><div className="pending-documents-page"><Navbar /><PendingDocuments /></div></ProtectedRoute>} />
      </Routes>
      </Suspense>
    </Router>
    </AuthProvider>
  );
}

export default App;
