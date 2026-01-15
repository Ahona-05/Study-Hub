import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import FeedPage from "./pages/FeedPage";
import NotesPage from "./pages/NotesPage";
import HelpDeskPage from "./pages/HelpDeskPage";
import EventsPage from "./pages/EventsPage";
import GoodWorksPage from "./pages/GoodWorksPage";
import RisingStarsPage from "./pages/RisingStarsPage";
import AlumniPage from "./pages/AlumniPage";
import BrightStudentsPage from "./pages/BrightStudentsPage";
import ProfilePage from "./pages/ProfilePage";
import AdminDashboard from "./pages/AdminDashboard";

// CSS
import "./pages/Auth.css";
import "./pages/HomePage.css";
import "./pages/Dashboard.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* User Dashboard & Pages */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/help-desk" element={<HelpDeskPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/good-works" element={<GoodWorksPage />} />
        <Route path="/rising-stars" element={<RisingStarsPage />} />
        <Route path="/alumni" element={<AlumniPage />} />
        <Route path="/bright-students" element={<BrightStudentsPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* Admin Page */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
