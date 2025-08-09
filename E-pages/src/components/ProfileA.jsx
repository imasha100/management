import { useState } from "react";
import { FaEnvelope, FaPhone, FaBriefcase, FaCalendarAlt } from "react-icons/fa";
import { FaPen, FaCheck } from "react-icons/fa6";
import LOGO from "../assets/logo.png";

const Dashboard = () => {
  const [editMode, setEditMode] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const [profileData, setProfileData] = useState({
    fullName: "Semitha Rukshan",
    email: "semitharukshan@gmail.com",
    contactNumber: "0785643234",
    jobTitle: "Manager",
    companyEmail: "companymail@gmail.com",
    companyJoinDate: "2025/05/07",
  });

  const handleCall = (number) => {
    const confirmed = window.confirm("Do you want to call this number?");
    if (confirmed) {
      window.location.href = `tel:${number}`;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex-1 p-6 sm:p-8 bg-gray-100 text-gray-800">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl sm:text-2xl font-bold">Admin Profile</h2>
        <button
          onClick={() => setEditMode(!editMode)}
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

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Profile Banner */}
        <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center text-white gap-6">
          <div className="flex items-center space-x-6">
            {/* Profile Image Upload */}
            <div className="relative">
              <label htmlFor="profilePhotoUpload" className="cursor-pointer">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt="Profile"
                    className="w-16 h-16 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-white"
                  />
                ) : (
                  <div className="w-16 h-16 sm:w-14 sm:h-14 bg-gray-400 rounded-full flex items-center justify-center text-2xl sm:text-xl font-bold">
                    {profileData.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                )}
              </label>
              {editMode && (
                <input
                  type="file"
                  id="profilePhotoUpload"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
              )}
            </div>

            {/* Name & Job Title */}
            <div>
              {editMode ? (
                <>
                  <input
                    type="text"
                    name="fullName"
                    value={profileData.fullName}
                    onChange={handleChange}
                    className="bg-white text-black px-2 py-1 rounded w-full mb-2"
                  />
                  <input
                    type="text"
                    name="jobTitle"
                    value={profileData.jobTitle}
                    onChange={handleChange}
                    className="bg-white text-black px-2 py-1 rounded w-full"
                  />
                </>
              ) : (
                <>
                  <h3 className="text-2xl sm:text-xl font-bold">{profileData.fullName}</h3>
                  <p className="text-lg sm:text-base">{profileData.jobTitle}</p>
                </>
              )}
            </div>
          </div>

          {/* Company Logo */}
          <div className="bg-white p-3 sm:p-3 rounded-full">
            <img src={LOGO} alt="LOGO" className="w-12 h-12 sm:w-11 sm:h-11 object-contain" />
          </div>
        </div>

        {/* Details Section */}
        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 text-lg sm:text-base">
          {/* Personal Info */}
          <div>
            <h4 className="font-bold mb-5 sm:mb-6 text-2xl sm:text-xl">Personal Information</h4>
            {editMode ? (
              <>
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleChange}
                  className="w-full mb-3 p-2 border rounded"
                />
                <input
                  type="text"
                  name="contactNumber"
                  value={profileData.contactNumber}
                  onChange={handleChange}
                  className="w-full mb-3 p-2 border rounded"
                />
                <input
                  type="text"
                  name="jobTitle"
                  value={profileData.jobTitle}
                  onChange={handleChange}
                  className="w-full mb-3 p-2 border rounded"
                />
              </>
            ) : (
              <>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileData.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 mb-3 underline cursor-pointer"
                >
                  <FaEnvelope className="text-gray-600 text-xl" />
                  <span className="break-all">{profileData.email}</span>
                </a>
                <div
                  onClick={() => handleCall(profileData.contactNumber)}
                  className="flex items-center space-x-4 mb-3 cursor-pointer hover:underline"
                >
                  <FaPhone className="text-gray-600 text-xl" />
                  <span>{profileData.contactNumber}</span>
                </div>
                <div className="flex items-center space-x-4 mb-3 cursor-pointer">
                  <FaBriefcase className="text-gray-600 text-xl" />
                  <span>{profileData.jobTitle}</span>
                </div>
              </>
            )}
          </div>

          {/* Company Info */}
          <div>
            <h4 className="font-bold mb-5 sm:mb-6 text-2xl sm:text-xl">Company Information</h4>
            {editMode ? (
              <>
                <input
                  type="email"
                  name="companyEmail"
                  value={profileData.companyEmail}
                  onChange={handleChange}
                  className="w-full mb-3 p-2 border rounded"
                />
                <input
                  type="text"
                  name="companyJoinDate"
                  value={profileData.companyJoinDate}
                  onChange={handleChange}
                  className="w-full mb-3 p-2 border rounded"
                />
                <input
                  type="text"
                  name="contactNumber"
                  value={profileData.contactNumber}
                  onChange={handleChange}
                  className="w-full mb-3 p-2 border rounded"
                />
              </>
            ) : (
              <>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileData.companyEmail}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 mb-3 underline cursor-pointer"
                >
                  <FaEnvelope className="text-gray-600 text-xl" />
                  <span className="break-all">{profileData.companyEmail}</span>
                </a>
                <div
                  onClick={() => handleCall(profileData.contactNumber)}
                  className="flex items-center space-x-4 mb-3 cursor-pointer hover:underline"
                >
                  <FaPhone className="text-gray-600 text-xl" />
                  <span>{profileData.contactNumber}</span>
                </div>
                <div className="flex items-center space-x-4 mb-3 cursor-pointer">
                  <FaCalendarAlt className="text-gray-600 text-xl" />
                  <span>Joined - {profileData.companyJoinDate}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;