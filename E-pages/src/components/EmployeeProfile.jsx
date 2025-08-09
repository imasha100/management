import React, { useState } from "react";
import { MdEmail, MdPhone, MdWork, MdDateRange } from "react-icons/md";
import { FaPen, FaCheck } from "react-icons/fa"; // Import icons
import image from "../assets/image.png";

const EmployeeProfile = () => {
  // Initialize with sample employee data
  const [employee, setEmployee] = useState({
    name: "Tharindu Karunarthna",
    role: "UI/UX Designer",
    empNumber: "EMP 001",
    email: "tharindu@gmail.com",
    phone: "+94 7856288978",
    position: "Internship (Remote)",
  });

  const [editMode, setEditMode] = useState(false);
  // State to hold temporary edits
  const [editedEmployee, setEditedEmployee] = useState({ ...employee });

  const sampleCompany = {
    email: "techwoxsolution@gmail.com",
    phone: "+94 5624500788",
    joinedDate: "January 15, 2024",
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const handlePhoneClick = (phoneNumber) => {
    if (window.confirm(`Do you want to call ${phoneNumber}?`)) {
      window.location.href = `tel:${phoneNumber}`;
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditedEmployee((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    setEmployee({ ...editedEmployee }); // Update the main employee state
    setEditMode(false); // Exit edit mode
  };

  const handleEditButtonClick = () => {
    if (editMode) {
      handleSave();
    } else {
      setEditedEmployee({ ...employee }); // Populate editedEmployee with current data when entering edit mode
      setEditMode(true);
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-100 p-4 sm:p-6 md:p-8">
      {/* Title + Edit Button */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-black font-serif text-2xl font-extrabold text-left">
          Employee Profile
        </h2>
        <button
          onClick={handleEditButtonClick}
          className="bg-blue-600 hover:bg-blue-950 text-white px-4 py-2 rounded-md flex items-center gap-2 cursor-pointer"
        >
          {editMode ? (
            <>
              <FaCheck /> Save
            </>
          ) : (
            <>
              <FaPen /> Edit
            </>
          )}
        </button>
      </div>

      {/* Profile card */}
      <div className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white p-6 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-white text-indigo-600 font-bold rounded-full w-14 h-14 flex items-center justify-center text-2xl shadow-md">
            {getInitials(employee.name)}
          </div>
          <div className="leading-tight text-center sm:text-left">
            {editMode ? (
              <input
                type="text"
                name="name"
                value={editedEmployee.name}
                onChange={handleEditChange}
                className="text-lg font-semibold bg-white text-black rounded p-1 w-full"
              />
            ) : (
              <h1 className="text-lg font-semibold">{employee.name}</h1>
            )}

            {editMode ? (
              <input
                type="text"
                name="role"
                value={editedEmployee.role}
                onChange={handleEditChange}
                className="text-sm bg-white text-black rounded p-1 w-full mt-1"
              />
            ) : (
              <p className="text-sm">{employee.role}</p>
            )}

            <p className="text-xs font-medium mt-0.5">
              Emp No: {employee.empNumber}
            </p>
          </div>
        </div>

        <div className="bg-white p-2 rounded-full flex-shrink-0">
          <img
            src={image}
            alt="Company Logo"
            className="w-12 h-12 object-contain"
          />
        </div>
      </div>

      {/* Information card */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Personal Info */}
          <div className="w-full md:w-1/2 md:border-r border-gray-300 md:pr-6">
            <h2 className="text-xl font-bold mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MdEmail className="text-gray-500" />
                {editMode ? (
                  <input
                    type="email"
                    name="email"
                    value={editedEmployee.email}
                    onChange={handleEditChange}
                    className="font-semibold bg-white text-black rounded p-1 w-full text-sm"
                  />
                ) : (
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${employee.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-600 hover:underline text-sm"
                  >
                    {employee.email}
                  </a>
                )}
              </div>

              <div className="flex items-center gap-3">
                <MdPhone className="text-gray-500" />
                {editMode ? (
                  <input
                    type="tel"
                    name="phone"
                    value={editedEmployee.phone}
                    onChange={handleEditChange}
                    className="font-semibold bg-white text-black rounded p-1 w-full text-sm"
                  />
                ) : (
                  <button
                    onClick={() => handlePhoneClick(employee.phone)}
                    className="font-semibold text-blue-600 hover:underline cursor-pointer text-sm"
                  >
                    {employee.phone}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <MdWork className="text-gray-500" />
                {editMode ? (
                  <input
                    type="text"
                    name="position"
                    value={editedEmployee.position}
                    onChange={handleEditChange}
                    className="font-semibold bg-white text-black rounded p-1 w-full text-sm"
                  />
                ) : (
                  <span className="font-semibold text-sm">
                    {employee.position}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Company Info (non-editable as per original request) */}
          <div className="w-full md:w-1/2 md:pl-6">
            <h2 className="text-xl font-bold mb-4">Company Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MdEmail className="text-gray-500" />
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${sampleCompany.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-600 hover:underline text-sm"
                >
                  {sampleCompany.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MdPhone className="text-gray-500" />
                <button
                  onClick={() => handlePhoneClick(sampleCompany.phone)}
                  className="font-semibold text-blue-600 hover:underline cursor-pointer text-sm"
                >
                  {sampleCompany.phone}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <MdDateRange className="text-gray-500" />
                <span className="font-semibold text-sm">
                  Joined {sampleCompany.joinedDate}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;