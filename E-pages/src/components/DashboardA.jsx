// src/components/DashboardA.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LOGO from "../assets/logo.png"; // Make sure this path is correct
import {
  FaUsers,
  FaCheckCircle,
  FaTasks,
  FaRegCalendarCheck,
  FaUserPlus,
  FaCalendarAlt,
} from "react-icons/fa";

// Stat card component
const StatCard = ({ label, value, color, icon }) => (
  <div className="bg-white p-6 rounded shadow border border-gray-300 flex items-center space-x-4 cursor-pointer">
    <div className={`text-4xl sm:text-3xl ${color} border-2 border-gray-300 rounded-full p-3`}>
      {icon}
    </div>
    <div>
      <p className="text-base sm:text-sm text-gray-600 mb-1">{label}</p>
      <p className={`text-xl sm:text-lg font-bold ${color}`}>{value}</p>
    </div>
  </div>
);

// Quick action button
const QuickAction = ({ label, icon, iconColor = "text-blue-500", onClick }) => (
  <div
    onClick={onClick}
    className="bg-white p-6 rounded shadow border border-gray-300 text-lg sm:text-base text-gray-700 cursor-pointer hover:bg-gray-100 flex flex-col items-center space-y-3"
  >
    <div className={`text-3xl sm:text-2xl ${iconColor} border-2 border-gray-300 rounded-full p-3`}>
      {icon}
    </div>
    <span className="text-base sm:text-sm">{label}</span>
  </div>
);

// Initials generator
const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

// Activity card
const ActivityItem = ({ time, message }) => {
  const userName = message.split(" ").slice(0, 2).join(" ");
  const initials = getInitials(userName);

  return (
    <div className="border border-gray-300 rounded p-4 mb-3 text-lg sm:text-base text-gray-800 flex space-x-4 items-center">
      <div className="w-12 h-12 bg-gray-400 text-white flex items-center justify-center rounded-full font-semibold text-xl">
        {initials}
      </div>
      <div>
        <p className="font-semibold">{message}</p>
        <p className="text-base sm:text-sm text-gray-500">{time}</p>
      </div>
    </div>
  );
};

// Dashboard component
const DashboardA = () => {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
    department: "",
    status: "",
    photo: null,
  });

  const allActivities = [
    { time: "30 minutes ago", message: "Semitha Rukshan completed task create a home page" },
    { time: "1 hour ago", message: "Semitha Rukshan clock in" },
    { time: "3 hours ago", message: "Navodi Sithara reviewed monthly report" },
    { time: "Yesterday", message: "Imasha Karunathilaka added new employee" },
  ];
  const [visibleCount, setVisibleCount] = useState(2);

  const handleSeeMore = () => {
    setVisibleCount((prev) => Math.min(prev + 2, allActivities.length));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      photo: file,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Employee Data:", formData);
    setShowForm(false);
    setFormData({
      name: "",
      email: "",
      position: "",
      department: "",
      status: "",
      photo: null,
    });
  };

  return (
    <div className="p-6 sm:p-8 bg-gray-100 flex-1 text-gray-800">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 sm:p-8 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl sm:text-2xl font-bold">Welcome back!</h1>
          <p className="text-lg sm:text-base">Today is Wednesday, June 4, 2025</p>
        </div>
        <div className="bg-white p-3 rounded-full">
          <img src={LOGO} alt="LOGO" className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Employees" value="20" color="text-blue-600" icon={<FaUsers />} />
        <StatCard label="Completed Tasks" value="30" color="text-green-600" icon={<FaCheckCircle />} />
        <StatCard label="Tasks In Progress" value="50" color="text-yellow-600" icon={<FaTasks />} />
        <StatCard label="Attendance Rate" value="95%" color="text-purple-600" icon={<FaRegCalendarCheck />} />
      </div>

      {/* Quick Actions */}
      <h3 className="text-2xl sm:text-xl font-semibold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
        <QuickAction
          label="Add Employee"
          icon={<FaUserPlus />}
          iconColor="text-blue-600"
          onClick={() => setShowForm(!showForm)}
        />
        <QuickAction
          label="Manage Team"
          icon={<FaUsers />}
          iconColor="text-purple-600"
          onClick={() => navigate("/manage-teams")} // THIS IS THE KEY LINK
        />
        <QuickAction
          label="View Tasks"
          icon={<FaTasks />}
          iconColor="text-yellow-600"
          onClick={() => navigate("/task")}
        />
        <QuickAction
          label="Schedule"
          icon={<FaCalendarAlt />}
          iconColor="text-green-600"
          onClick={() => navigate("/schedule")}
        />
      </div>

      {/* Add Employee Form */}
      {showForm && (
        <div className="bg-white p-6 rounded shadow border border-gray-300 mb-8">
          <h3 className="text-xl font-semibold mb-4">Add New Employee</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Name"
              required
              className="w-full p-3 border rounded-2xl"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email"
              required
              className="w-full p-3 border rounded-2xl"
            />
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              placeholder="Position"
              required
              className="w-full p-3 border rounded-2xl"
            />
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              placeholder="Department"
              required
              className="w-full p-3 border rounded-2xl"
            />
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              required
              className="w-full p-3 border rounded-2xl"
            >
              <option value="">Select Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <div>
              <label className="block mb-1 font-medium">Profile Photo</label>
              <input
                type="file"
                name="photo"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full p-2 border rounded-2xl cursor-pointer"
              />
              {formData.photo && (
                <img
                  src={URL.createObjectURL(formData.photo)}
                  alt="Preview"
                  className="mt-2 w-20 h-20 rounded-full object-cover border cursor-pointer"
                />
              )}
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-950 cursor-pointer"
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Recent Activities */}
      <h3 className="text-2xl sm:text-xl font-semibold mb-4">Recent Activities</h3>
      <div className="bg-white rounded shadow p-6">
        {allActivities.slice(0, visibleCount).map((activity, index) => (
          <ActivityItem key={index} time={activity.time} message={activity.message} />
        ))}
        {visibleCount < allActivities.length && (
          <button
            onClick={handleSeeMore}
            className="mt-4 text-blue-600 hover:underline text-sm sm:text-base cursor-pointer"
          >
            See More
          </button>
        )}
      </div>
    </div>
  );
};

export default DashboardA; // Ensure this matches your App.js import