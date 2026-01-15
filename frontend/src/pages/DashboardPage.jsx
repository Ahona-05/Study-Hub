// DashboardPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { 
  FaNewspaper, FaBook, FaQuestionCircle, FaCalendarAlt, FaHeart, 
  FaStar, FaUsers, FaLightbulb, FaUser, FaSignOutAlt, FaBars, FaTimes 
} from "react-icons/fa";
import "./Dashboard.css";

// Import your actual pages
import FeedPage from "./FeedPage";
import NotesPage from "./NotesPage";
import HelpDeskPage from "./HelpDeskPage"; 
import EventsPage from "./EventsPage";
import GoodWorksPage from "./GoodWorksPage";
import RisingStarsPage from "./RisingStarsPage";
import AlumniPage from "./AlumniPage";
import BrightStudentsPage from "./BrightStudentsPage";
import ProfilePage from "./ProfilePage"; // <-- your Profile Page

export default function DashboardPage() {
  const [activePage, setActivePage] = useState("feed");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { name: "Profile", id: "profile", icon: FaUser, color: "#8b5cf6" },
    { name: "Notes", id: "notes", icon: FaBook, color: "#10b981" },
    { name: "Help Desk", id: "help-desk", icon: FaQuestionCircle, color: "#f59e0b" },
    { name: "Events & Workshops", id: "events", icon: FaCalendarAlt, color: "#ef4444" },
    { name: "Good Works", id: "good-works", icon: FaHeart, color: "#ec4899" },
    { name: "Rising Stars", id: "rising-stars", icon: FaStar, color: "#746a4e" },
    { name: "Alumni", id: "alumni", icon: FaUsers, color: "#06b6d4" },
    { name: "Bright Students", id: "bright-students", icon: FaLightbulb, color: "#14b8a6" }
  ];

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Render active page
  const renderContent = () => {
    switch(activePage) {
      case "feed": return <FeedPage/>;
      case "profile": return <ProfilePage />; // actual profile page
      case "notes": return <NotesPage />;
      case "help-desk": return <HelpDeskPage />;
      case "events": return <EventsPage />;
      case "good-works": return <GoodWorksPage />;
      case "rising-stars": return <RisingStarsPage />;
      case "alumni": return <AlumniPage />;
      case "bright-students": return <BrightStudentsPage />;
      default: return <FeedContent />;
    }
  };

  return (
    <div className="dashboard-container">
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="mobile-menu-btn"
      >
        {sidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-container">
            <div className="logo-icon">🎓</div>
            <div>
              <h1 className="logo-title">EduHub</h1>
              <p className="logo-subtitle">Academic Portal</p>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {/* Feed */}
          <div className="nav-section">
            <p className="nav-label">Main</p>
            <button
              onClick={() => { setActivePage("feed"); setSidebarOpen(false); }}
              className={`nav-item ${activePage === "feed" ? "active feed-active" : ""}`}
            >
              <FaNewspaper size={20} />
              <span>Feed</span>
              {activePage === "feed" && <div className="active-indicator" />}
            </button>
          </div>

          {/* Other Menu Items */}
          <div className="nav-section">
            <p className="nav-label">Navigation</p>
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActivePage(item.id); setSidebarOpen(false); }}
                  className={`nav-item ${activePage === item.id ? "active" : ""}`}
                >
                  <div 
                    className="nav-icon-wrapper"
                    style={{ 
                      background: activePage === item.id ? item.color : "rgba(255,255,255,0.05)" 
                    }}
                  >
                    <IconComponent size={18} />
                  </div>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Logout */}
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="sidebar-overlay" />
      )}

      {/* Main Content */}
      <div className="main-content">
        {renderContent()}
      </div>
    </div>
  );
}

// ===================== Page Content Components =====================
function FeedContent() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Campus Feed</h1>
        <p className="page-subtitle">Stay connected with campus news, events, and community updates</p>
      </div>
      <div className="create-post-card">
        <div className="create-post-content">
          <div className="user-avatar-create">U</div>
          <input 
            type="text"
            placeholder="Share something with your campus community..."
            className="create-post-input"
          />
        </div>
      </div>
      <div className="empty-feed-state">
        <div className="empty-feed-icon">📝</div>
        <h3 className="empty-feed-title">No posts yet</h3>
        <p className="empty-feed-text">Be the first to share something with your community!</p>
      </div>
    </div>
  );
}
