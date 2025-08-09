import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// --- Shared Components ---
import Header from "./components/Header";
import Login from "./components/Login"; // Login for both admin & employee

// --- Employee Components ---
import Sidebar from "./components/Sidebar"; // Employee Sidebar
import EmployeeDash from "./components/EmployeeDash";
import EmployeeProfile from "./components/EmployeeProfile";
import EmployeeAttendance from "./components/EmployeeAttendance";
import EmployeeTask from "./components/EmployeeTask";
import EmployeeSettings from "./components/EmployeeSettings";
import EmployeeMessage from "./components/EmployeeMessages";

// --- Admin Components ---
import SidebarA from "./components/SidebarA"; // Admin Sidebar
import DashboardA from "./components/DashboardA"; // Admin Dashboard
import ProfileA from "./components/ProfileA"; // Admin Profile (if different)
import AttendanceA from "./components/AttendanceA"; // Admin Attendance (if different)
import TaskA from "./components/TaskA"; // Admin Task (if different)
import AdminToolsU from "./components/AdminToolsU";
import Settings from "./components/Settings"; // Admin Settings (can be shared or separate)
import Messaging from "./components/Messaging"; // Admin Messaging (can be shared or separate)
import CalendarSchedule from "./components/CalendarSchedule";
import ManageTeamsPage from "./components/ManageTeamsPage";

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole"));

  const [profileData, setProfileData] = useState({
    fullName: "Semitha Rukshan",
    email: "semitharukshan@gmail.com",
    contactNumber: "0785643234",
    jobTitle: "Manager",
    companyEmail: "companymail@gmail.com",
    companyJoinDate: "2025/05/07",
  });
  const [profilePhoto, setProfilePhoto] = useState(null);

  useEffect(() => {
    if (userRole) {
      localStorage.setItem("userRole", userRole);
    } else {
      localStorage.removeItem("userRole");
    }
  }, [userRole]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const handleLoginSuccess = (role) => {
    setUserRole(role);
  };

  const handleLogout = () => {
    setUserRole(null);
  };

  const MainLayout = ({ children, role }) => (
    <div className="flex h-screen overflow-hidden">
      {role === "employee" ? (
        <Sidebar
          isOpen={sidebarOpen}
          toggleSidebar={toggleSidebar}
          searchTerm={searchTerm}
        />
      ) : (
        <SidebarA
          isOpen={sidebarOpen}
          toggleSidebar={toggleSidebar}
          searchTerm={searchTerm}
        />
      )}
      <div className="flex flex-col flex-1">
        <div className="sticky top-0 z-50">
          <Header
            toggleSidebar={toggleSidebar}
            onSearchChange={handleSearchChange}
            onLogout={handleLogout}
          />
        </div>

        <div className="flex-1 bg-gray-100 p-4 overflow-auto">{children}</div>
      </div>
    </div>
  );

  return (
    <Routes>
      {/* Login route always accessible */}
      <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />

      {/* Redirect "/" and all unmatched paths to /login if not logged in */}
      {!userRole && (
        <>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </>
      )}

      {/* Employee routes */}
      {userRole === "employee" && (
        <Route
          path="/*"
          element={
            <MainLayout role="employee">
              <Routes>
                <Route index element={<EmployeeDash />} />
                <Route path="profile" element={<EmployeeProfile />} />
                <Route path="attendance" element={<EmployeeAttendance />} />
                <Route path="task" element={<EmployeeTask />} />
                <Route path="settings" element={<EmployeeSettings />} />
                <Route path="messages" element={<EmployeeMessage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </MainLayout>
          }
        />
      )}

      {/* Admin routes */}
      {userRole === "admin" && (
        <Route
          path="/*"
          element={
            <MainLayout role="admin">
              <Routes>
                <Route
                  index
                  element={
                    <DashboardA
                      profileData={profileData}
                      setProfileData={setProfileData}
                      profilePhoto={profilePhoto}
                      setProfilePhoto={setProfilePhoto}
                    />
                  }
                />
                <Route path="profile" element={<ProfileA />} />
                <Route path="attendance" element={<AttendanceA />} />
                <Route path="task" element={<TaskA />} />
                <Route path="admintools" element={<AdminToolsU />} />
                <Route path="messaging" element={<Messaging />} />
                <Route path="sidebar" element={<SidebarA />} />
                <Route
                  path="settings"
                  element={
                    <Settings
                      profileData={profileData}
                      setProfileData={setProfileData}
                      profilePhoto={profilePhoto}
                      setProfilePhoto={setProfilePhoto}
                    />
                  }
                />
                <Route path="schedule" element={<CalendarSchedule />} />
                <Route path="manage-teams" element={<ManageTeamsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </MainLayout>
          }
        />
      )}
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
