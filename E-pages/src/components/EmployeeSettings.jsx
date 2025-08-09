import React, { useState, useRef, useEffect } from 'react';
import { FiUser, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { MdEdit } from 'react-icons/md';

const EmployeeSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  // State for profile data
  const [userData, setUserData] = useState({
    fullName: '',
    email: '',
    contact: '',
  });

  // State for password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // State for password visibility
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // State and ref for profile image
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);

  // Load user data on mount (simulate fetching from backend or localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem("employeeProfile");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserData(parsed);
      if (parsed.image) setPreviewImage(parsed.image);
    } else {
      // default mock data (for demo)
      const mockData = {
        fullName: "Tharindu Karunarthana",
        email: "tharindu@gmail.com",
        contact: "9876543210",
      };
      setUserData(mockData);
    }
  }, []);

  // Effect to clean up object URL for preview image
  useEffect(() => {
    return () => {
      if (previewImage) URL.revokeObjectURL(previewImage);
    };
  }, [previewImage]);

  // --- Profile Tab Handlers ---

  // Save updated profile to localStorage
  const handleProfileSubmit = () => {
    const updatedData = {
      ...userData,
      image: previewImage,
    };
    localStorage.setItem("employeeProfile", JSON.stringify(updatedData));
    alert("Profile updated successfully!");
  };

  // Upload photo click handler
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // File change handler for photo upload
  const handleFileChange = (event) => {
    const files = event.target.files;
    if (files?.length > 0) {
      const file = files[0];
      const previewURL = URL.createObjectURL(file);
      setPreviewImage(previewURL);
    }
  };

  // --- Security Tab Handler ---

  const handleChangePassword = () => {
    // In a real application, you would send these passwords to a backend API
    // for validation and update.
    // For this example, we'll simulate basic client-side validation.

    if (currentPassword === '' || newPassword === '' || confirmPassword === '') {
      alert('Please fill in all password fields.');
      return;
    }

    if (newPassword.length < 6) {
      alert('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('New password and confirm password do not match.');
      return;
    }

    // Simulate checking current password (e.g., against a stored hash or a dummy value)
    // IMPORTANT: Never store actual passwords in localStorage for security!
    // This is just for demonstration. In a real app, this check happens on the backend.
    const storedCurrentPasswordHash = "emp123"; // Dummy: Replace with actual backend check
    if (currentPassword !== storedCurrentPasswordHash) { // This comparison is for demo purposes only
      alert('Current password is incorrect. (In a real app, this is checked on the backend)');
      return;
    }


    alert('Password changed successfully! (In a real app, this would update the backend)');
    // Clear password fields after successful change
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex justify-between items-center mb-6 mt-2 px-0">
        <h1 className="text-2xl font-serif font-bold text-gray-800 ml-4">Settings</h1>
        {/* Conditionally render save button based on active tab */}
        {activeTab === 'profile' && (
          <button
            onClick={handleProfileSubmit}
            className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition duration-300 mr-4"
          >
            Save Changes
          </button>
        )}
        {activeTab === 'security' && (
          <button
            onClick={handleChangePassword}
            className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition duration-300 mr-4"
          >
            Save Changes
          </button>
        )}
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl border border-gray-200 p-8">
        <div className="flex flex-row space-x-2 mb-1 border-b border-gray-300">
          {/* Profile Tab Button */}
          <div
            onClick={() => setActiveTab('profile')}
            className={`flex items-center space-x-2 cursor-pointer p-2 flex-1 justify-start ${
              activeTab === 'profile' ? 'border-b-4 border-blue-600' : ''
            }`}
          >
            <FiUser className={`h-5 w-5 ${activeTab === 'profile' ? 'text-blue-600' : 'text-gray-500'}`} />
            <span className={`text-lg font-semibold ${activeTab === 'profile' ? 'text-blue-600' : 'text-gray-700'}`}>
              Profile
            </span>
          </div>
          {/* Security Tab Button */}
          <div
            onClick={() => setActiveTab('security')}
            className={`flex items-center space-x-2 cursor-pointer p-2 flex-1 justify-start ${
              activeTab === 'security' ? 'border-b-4 border-blue-600' : ''
            }`}
          >
            <FiLock className={`h-5 w-5 ${activeTab === 'security' ? 'text-blue-600' : 'text-gray-500'}`} />
            <span className={`text-lg font-semibold ${activeTab === 'security' ? 'text-blue-600' : 'text-gray-700'}`}>
              Security
            </span>
          </div>
        </div>

        {/* --- Profile Content --- */}
        {activeTab === 'profile' && (
          <>
            <div className="flex mt-3">
              <div className="w-1/2 flex flex-col items-start space-y-3">
                <div className="flex items-center justify-start space-x-6">
                  <div className="w-16 h-16 bg-gray-300 rounded-full overflow-hidden flex items-center justify-center">
                    {previewImage ? (
                      <img src={previewImage} alt="Profile Preview" className="w-full h-full object-cover" />
                    ) : (
                      // Fallback for no image, e.g., display initials
                      <span className="text-xl font-bold text-black">
                        {userData.fullName ? userData.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : 'TK'}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <button
                      onClick={handleUploadClick}
                      className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md hover:bg-blue-700 transition duration-300"
                    >
                      Upload Photo
                    </button>
                    <input
                      type="file"
                      accept="image/png, image/jpeg"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <span className="text-sm text-gray-500 mt-1">JPG or PNG. Max size of 1MB</span>
                  </div>
                </div>
              </div>
              <div className="w-1/2"></div> {/* Placeholder for right side if needed */}
            </div>

            <div className="mt-3 space-y-2">
              {["fullName", "email", "contact"].map((field, idx) => (
                <div key={idx} className="relative">
                  <label className="block text-gray-700 font-medium mb-1 capitalize">
                    {field === "fullName" ? "Full Name" : field === "contact" ? "Contact Number" : field}
                  </label>
                  <input
                    type="text"
                    value={userData[field]}
                    onChange={(e) => setUserData({ ...userData, [field]: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <MdEdit className="absolute right-3 top-9 text-gray-400 cursor-pointer text-xl" />
                </div>
              ))}
            </div>
          </>
        )}

        {/* --- Security Content --- */}
        {activeTab === 'security' && (
          <div className="mt-3 max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Change Password</h2>
            <div className="space-y-3">
              {[
                { label: "Current Password", value: currentPassword, setter: setCurrentPassword, show: showCurrentPassword, toggle: setShowCurrentPassword },
                { label: "New Password", value: newPassword, setter: setNewPassword, show: showNewPassword, toggle: setShowNewPassword },
                { label: "Confirm Password", value: confirmPassword, setter: setConfirmPassword, show: showConfirmPassword, toggle: setShowConfirmPassword },
              ].map(({ label, value, setter, show, toggle }, idx) => (
                <div key={idx} className="relative">
                  <label className="block text-gray-700 font-medium mb-1">{label}</label>
                  <input
                    type={show ? 'text' : 'password'}
                    value={value} // Connect input value to state
                    onChange={(e) => setter(e.target.value)} // Update state on change
                    className="w-full border border-gray-300 rounded-md px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-9 text-gray-500"
                    onClick={() => toggle(!show)}
                    aria-label={`Toggle ${label.toLowerCase()} visibility`}
                  >
                    {show ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeSettings;