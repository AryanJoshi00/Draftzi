import React, { lazy, Suspense, useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { clearProfile, loadClients, loadDeadlines, loadDocuments, loadProfile } from "../lib/store";
import { daysFromToday, daysUntil, describeDue, formatLongDate } from "../lib/dates";
import { pressable } from "../lib/pressable";
import { useEscape } from "../hooks/useEscape";
import {
  FaUser,
  FaTimes,
  FaChartLine,
  FaFileAlt,
  FaCalendarAlt,
  FaArrowRight,
  FaBell,
  FaCog,
  FaStar,
  FaWrench,
  FaQuestionCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import "../styles/Dashboard.css";
import lawyerImage from "@assets/images/lawyer.webp";
import hrwomanImage from "@assets/images/HRwoman.webp";
import cacsImage from "@assets/images/cacs.webp";

const GrowthChart = lazy(() => import("./GrowthChart"));

// Running total at the end of each of the last 8 weeks
const weeklyTotals = (dates, key) =>
  Array.from({ length: 8 }, (_, i) => {
    const weekEnd = daysFromToday(-7 * (7 - i));
    return { label: `Week ${i + 1}`, [key]: dates.filter((date) => date <= weekEnd).length };
  });

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

// Custom hook for number animation
const useCountAnimation = (endValue, duration = 1500, delay = 0) => {
  const [currentValue, setCurrentValue] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(true);
      const startTime = Date.now();
      const startValue = 0;
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const animatedValue = Math.floor(startValue + (endValue - startValue) * easeOut);
        
        setCurrentValue(animatedValue);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCurrentValue(endValue);
          setIsAnimating(false);
        }
      };
      
      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timer);
  }, [endValue, duration, delay]);

  return { currentValue, isAnimating };
};

// Animated Number Component
const AnimatedNumber = ({ value, delay = 0, className = "" }) => {
  const { currentValue, isAnimating } = useCountAnimation(value, 1500, delay);
  
  return (
    <div className={`metric-number ${isAnimating ? 'animating' : ''} ${className}`}>
      {currentValue}
    </div>
  );
};

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const userProfileState = location.state?.userProfile;
  const storedProfile = loadProfile();
  const userProfile = userProfileState || storedProfile;

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isContentTransitioning, setIsContentTransitioning] = useState(false);
  const [hasPageLoaded, setHasPageLoaded] = useState(false);
  const sidebarRef = useRef(null);
  const overlayRef = useRef(null);

  const [clients] = useState(loadClients);
  const [documents] = useState(loadDocuments);
  const [deadlines] = useState(() =>
    loadDeadlines()
      .filter((d) => daysUntil(d.date) >= 0)
      .sort((a, b) => a.date.localeCompare(b.date))
  );
  const dueThisWeek = deadlines.filter((d) => daysUntil(d.date) <= 7).length;
  const awaitingReview = documents.filter((d) => d.status !== "Approved").length;
  const METRICS = {
    totalClients: clients.length,
    documentsGenerated: documents.length,
    upcomingDeadlines: deadlines.length,
  };

  // Trigger animations on page load
  useEffect(() => {
    setHasPageLoaded(true);
  }, []);

  // Disable page scrolling when dashboard is mounted
  useEffect(() => {
    // Keep desktop lock, allow mobile to scroll
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    const applyOverflow = () => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      if (isMobile) {
        document.documentElement.style.overflow = previousHtmlOverflow || "";
        document.body.style.overflow = previousBodyOverflow || "";
      } else {
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
      }
    };

    applyOverflow();
    window.addEventListener("resize", applyOverflow);

    return () => {
      window.removeEventListener("resize", applyOverflow);
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, []);

  const weeklyClientGrowth = weeklyTotals(clients.map((c) => c.joinDate), "clients");
  const weeklyDocumentsGrowth = weeklyTotals(documents.map((d) => d.createdDate), "documents");

  // Handle sidebar toggle
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  useEscape(isSidebarOpen, () => setIsSidebarOpen(false));

  // Handle metric card selection
  const handleMetricSelect = (metricKey) => {
    if (selectedMetric === metricKey) return;

    setIsContentTransitioning(true);
    setIsAnimating(true);

    // Add a small delay for smooth transition
    setTimeout(() => {
      setSelectedMetric(metricKey);
      setIsContentTransitioning(false);
    }, 150);

    // Reset animation after completion
    setTimeout(() => setIsAnimating(false), 1000);
  };

  // Handle navigation to different pages
  const handleNavigation = (page) => {
    navigate(`/${page}`);
  };

  // Handle click outside sidebar and body scroll
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
    };

    if (isSidebarOpen) {
      document.addEventListener("pointerdown", handleClickOutside, true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside, true);
      document.body.style.overflow = "unset";
    };
  }, [isSidebarOpen]);

  const handleSidebarNav = (itemId) => {
    switch (itemId) {
      case "notifications":
        navigate("/notifications");
        break;
      case "profile-settings":
        navigate("/profile-settings");
        break;
      case "upgrade-plan":
        navigate("/upgrade-plan");
        break;
      case "account-settings":
        navigate("/account-settings");
        break;
      case "help":
        navigate("/help");
        break;
      case "logout":
        clearProfile();
        navigate("/");
        break;
      default:
        break;
    }
    setIsSidebarOpen(false);
  };

  return (
    <div className="dashboard-page-wrapper">
      <div className="dashboard-container">
        <h1 className="sr-only">Dashboard</h1>
        {/* Left Section - Profile and Metrics */}
        <div className="dashboard-left">
          {/* Profile Icon */}
          <div className="profile-section">
            <div className="profile-icon" {...pressable(toggleSidebar)} aria-label="Open profile menu" aria-expanded={isSidebarOpen}>
              <FaUser />
              {dueThisWeek > 0 && <div className="notification-dot"></div>}
            </div>
          </div>

          {/* Metric Cards */}
          <div className="metrics-section">
            <div
              className={`metric-card ${
                selectedMetric === "totalClients" ? "selected" : ""
              } ${hasPageLoaded ? "loaded" : ""}`}
              {...pressable(() => handleMetricSelect("totalClients"))}
              aria-pressed={selectedMetric === "totalClients"}
            >
              <div className="metric-icon">
                <FaUser />
              </div>
              <AnimatedNumber value={METRICS.totalClients} delay={100} />
              <div className="metric-label">Total Clients</div>
              {selectedMetric === "totalClients" && isAnimating && (
                <div className="flow-animation"></div>
              )}
            </div>

            <div
              className={`metric-card ${
                selectedMetric === "documentsGenerated" ? "selected" : ""
              } ${hasPageLoaded ? "loaded" : ""}`}
              {...pressable(() => handleMetricSelect("documentsGenerated"))}
              aria-pressed={selectedMetric === "documentsGenerated"}
            >
              <div className="metric-icon">
                <FaFileAlt />
              </div>
              <AnimatedNumber value={METRICS.documentsGenerated} delay={200} />
              <div className="metric-label">Documents Generated</div>
              {selectedMetric === "documentsGenerated" && isAnimating && (
                <div className="flow-animation"></div>
              )}
            </div>


            <div
              className={`metric-card ${
                selectedMetric === "upcomingDeadlines" ? "selected" : ""
              } ${hasPageLoaded ? "loaded" : ""}`}
              {...pressable(() => handleMetricSelect("upcomingDeadlines"))}
              aria-pressed={selectedMetric === "upcomingDeadlines"}
            >
              <div className="metric-icon">
                <FaCalendarAlt />
              </div>
              <AnimatedNumber value={METRICS.upcomingDeadlines} delay={400} />
              <div className="metric-label">Upcoming Deadlines</div>
              {selectedMetric === "upcomingDeadlines" && isAnimating && (
                <div className="flow-animation"></div>
              )}
            </div>
          </div>
        </div>

        {/* Right Section - Main Content */}
        <div className="dashboard-right">
          {selectedMetric ? (
            <div
              className={`metric-detail-container ${
                isContentTransitioning
                  ? "content-transitioning"
                  : "content-visible"
              }`}
            >
              {selectedMetric === "totalClients" && (
                <>
                  <h2 className="section-title">Client Summary</h2>
                  <p className="chart-subtitle">Last 8 weeks</p>
                  <div style={{ width: '100%', height: '220px' }}>
                    <Suspense fallback={null}>
                      <GrowthChart data={weeklyClientGrowth} dataKey="clients" name="Total clients" />
                    </Suspense>
                  </div>
                  <div className="summary-section">
                    <h3>Summary</h3>
                    <ul className="summary-list">
                      <li>{plural(clients.length, "client")} in your vault</li>
                      <li>{plural(weeklyClientGrowth[7].clients - weeklyClientGrowth[3].clients, "client")} added in the last 4 weeks</li>
                    </ul>
                  </div>
                  <button
                    className="cta-btn"
                    onClick={() => handleNavigation("client-vault")}
                  >
                    Open Client Vault <FaArrowRight />
                  </button>
                </>
              )}

              {selectedMetric === "documentsGenerated" && (
                <>
                  <h2 className="section-title">Documents Overview</h2>
                  <p className="chart-subtitle">Last 8 weeks</p>
                  <div style={{ width: '100%', height: '220px' }}>
                    <Suspense fallback={null}>
                      <GrowthChart data={weeklyDocumentsGrowth} dataKey="documents" name="Total documents" />
                    </Suspense>
                  </div>
                  <div className="summary-section">
                    <h3>Summary</h3>
                    <ul className="summary-list">
                      <li>{plural(documents.length, "document")} drafted in total</li>
                      <li>{plural(weeklyDocumentsGrowth[7].documents - weeklyDocumentsGrowth[3].documents, "document")} drafted in the last 4 weeks</li>
                      <li>{plural(awaitingReview, "document")} not yet approved</li>
                    </ul>
                  </div>
                  <div className="cta-buttons">
                    <button
                      className="cta-btn primary"
                      onClick={() => handleNavigation("drafting")}
                    >
                      Draft New Document <FaArrowRight />
                    </button>
                    <button
                      className="cta-btn secondary"
                      onClick={() => handleNavigation("documents-overview")}
                    >
                      View All Documents <FaArrowRight />
                    </button>
                  </div>
                </>
              )}


              {selectedMetric === "upcomingDeadlines" && (
                <>
                  <h2 className="section-title">Compliance Deadlines</h2>
                  <div className="deadlines-preview">
                    {deadlines.length === 0 && <p>No upcoming deadlines.</p>}
                    {deadlines.slice(0, 3).map((d) => (
                      <div className={`deadline-item ${daysUntil(d.date) <= 1 ? "urgent" : ""}`} key={d.id}>
                        <div className="deadline-info">
                          <h4>{d.type} - {d.client}</h4>
                          <p>Due: {formatLongDate(d.date)} ({describeDue(d.date)})</p>
                        </div>
                        <div className={`priority-indicator ${d.priority}`} title={`${d.priority} priority`}></div>
                      </div>
                    ))}
                  </div>
                  <div className="summary-section">
                    <h3>Summary</h3>
                    <ul className="summary-list">
                      <li>{plural(dueThisWeek, "deadline")} in the next 7 days</li>
                      {deadlines[0] && <li>Next: {deadlines[0].type} for {deadlines[0].client}, {describeDue(deadlines[0].date)}</li>}
                    </ul>
                  </div>
                  <button
                    className="cta-btn"
                    onClick={() => handleNavigation("compliance-calendar")}
                  >
                    Open Compliance Calendar <FaArrowRight />
                  </button>
                </>
              )}
            </div>
          ) : (
            <div
              className={`empty-state ${
                isContentTransitioning
                  ? "content-transitioning"
                  : "content-visible"
              }`}
            >
              <div className="empty-state-content" style={{ width: '100%' }}>
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Growth Overview</h2>
                <div style={{ width: '100%', height: '260px' }}>
                  <Suspense fallback={null}>
                    <GrowthChart data={weeklyClientGrowth} dataKey="clients" name="Total clients" />
                  </Suspense>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Centered Slogan in Background */}
        <div className="dashboard-slogan">
          <div className="slogan-line top"></div>
          <div className="slogan-text">
            You have drafted <strong>{plural(documents.length, "document")}</strong> with{" "}
            <strong>DRAFTZI</strong>
          </div>
          <div className="slogan-line bottom"></div>
        </div>
      </div>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="sidebar-overlay" ref={overlayRef} onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <div
        className={`sidebar ${isSidebarOpen ? "open" : ""}`}
        inert={!isSidebarOpen}
        ref={sidebarRef}
      >
        <div className="sidebar-header">
          <h3>Profile</h3>
          <button className="close-btn" aria-label="Close profile menu" onClick={toggleSidebar}>
            <FaTimes />
          </button>
        </div>

        <div className="sidebar-content">
          {userProfile && (
            <div className="profile-info">
              <div className="profile-avatar face-avatar">
                <img src={userProfile?.userType === 'HR manager' ? hrwomanImage : ['Chartered Accountant', 'Company Secretary', 'Corporate'].includes(userProfile?.userType) ? cacsImage : lawyerImage} alt="Profile" />
              </div>
              <h4>{userProfile.name}</h4>
              <p>{userProfile.email}</p>
              <p className="industry">{userProfile.industry}</p>
            </div>
          )}

          <div className="sidebar-menu">
            <button className="menu-item" onClick={() => handleSidebarNav("notifications")}>
              <FaBell />
              <span>Notifications</span>
            </button>
            <button className="menu-item" onClick={() => handleSidebarNav("profile-settings")}>
              <FaCog />
              <span>Profile Settings</span>
            </button>
            <button className="menu-item" onClick={() => handleSidebarNav("upgrade-plan")}>
              <FaStar />
              <span>Upgrade Plan</span>
            </button>
            <button className="menu-item" onClick={() => handleSidebarNav("account-settings")}>
              <FaWrench />
              <span>Account Settings</span>
            </button>
            <button className="menu-item" onClick={() => handleSidebarNav("help")}>
              <FaQuestionCircle />
              <span>Help</span>
            </button>
            <button className="menu-item" onClick={() => handleSidebarNav("logout")}>
              <FaSignOutAlt />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}