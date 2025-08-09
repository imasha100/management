// Settings.jsx
import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen, faUser, faLock } from '@fortawesome/free-solid-svg-icons';

// Receive profileData, setProfileData, profilePhoto, setProfilePhoto as props
const Settings = ({ profileData, setProfileData, profilePhoto, setProfilePhoto }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const fileInputRef = useRef(null);

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (
      file &&
      file.size <= 1024 * 1024 &&
      (file.type === 'image/jpeg' || file.type === 'image/png')
    ) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result); // Use setProfilePhoto from props
      };
      reader.readAsDataURL(file);
    } else {
      alert('Only JPG or PNG files under 1MB are allowed.');
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleInputChange = (field, value) => {
    setProfileData({ ...profileData, [field]: value }); // Use setProfileData from props
  };

  return (
    <div className="p-8 sm:p-6">
      <h1 className="text-4xl sm:text-2xl font-semibold mb-6">Settings</h1>

      <div className="text-right mb-6">
        <button className="bg-indigo-600 cursor-pointer hover:bg-blue-950 active:scale-95 transition-transform duration-200 text-white px-8 py-4 sm:px-6 sm:py-3 rounded text-xl sm:text-base">
          Save Changes
        </button>
      </div>

      {/* Tab Buttons */}
      <div className="border-b border-gray-300 mb-6 flex gap-6">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-5 py-4 text-2xl sm:text-base ${
            activeTab === 'profile'
              ? 'border-b-2 border-indigo-500 font-semibold text-indigo-600'
              : ''
          }`}
        >
          <FontAwesomeIcon
            icon={faUser}
            className={activeTab === 'profile' ? 'text-indigo-600' : ''}
          />
          Profile
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-5 py-4 text-2xl sm:text-base ${
            activeTab === 'security'
              ? 'border-b-2 border-indigo-500 font-semibold text-indigo-600'
              : ''
          }`}
        >
          <FontAwesomeIcon
            icon={faLock}
            className={activeTab === 'security' ? 'text-indigo-600' : ''}
          />
          Security
        </button>
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="space-y-8 bg-white p-8 sm:p-6 rounded shadow">
          {/* Profile Picture Upload */}
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-gray-300 flex items-center justify-center text-3xl sm:text-xl font-bold">
              {profilePhoto ? ( // Use profilePhoto from props
                <img src={profilePhoto} alt="Profile" className="object-cover w-full h-full" />
              ) : (
                'SR'
              )}
            </div>

            <div>
              <button
                onClick={triggerFileInput}
                className="bg-indigo-600 cursor-pointer hover:bg-blue-950 active:scale-95 transition-transform duration-200 text-white px-6 py-3 sm:px-4 sm:py-2 rounded text-xl sm:text-base"
              >
                Upload Photo
              </button>
              <p className="text-lg sm:text-sm text-gray-500 mt-1">
                JPG or PNG. Max size of 1MB
              </p>
              <input
                type="file"
                accept="image/png, image/jpeg"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Profile Fields */}
          <div className="space-y-6">
            {[
              { label: 'Full Name', field: 'fullName', type: 'text' },
              { label: 'Email', field: 'email', type: 'email' },
              { label: 'Contact Number', field: 'contactNumber', type: 'tel' },
              // Removed: { label: 'Job Title', field: 'jobTitle', type: 'text' },
            ].map(({ label, field, type }) => (
              <div key={field}>
                <label className="block text-xl sm:text-sm font-medium">{label}</label>
                <div className="relative mt-2">
                  <input
                    type={type}
                    value={profileData[field]} // Use profileData from props
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    className="w-full border border-gray-300 p-4 sm:p-2 pr-12 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl sm:text-base"
                  />
                  <FontAwesomeIcon
                    icon={faPen}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer hover:text-gray-900"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Security Tab (No changes needed for state management here) */}
      {activeTab === 'security' && (
        <div className="space-y-8 bg-white p-8 sm:p-6 rounded shadow">
          <h2 className="text-3xl sm:text-xl font-semibold">Change Password</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-xl sm:text-sm font-medium text-gray-700">
                Current Password
              </label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-2xl p-4 sm:p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl sm:text-base"
              />
            </div>

            <div>
              <label className="block text-xl sm:text-sm font-medium text-gray-700">
                New Password
              </label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-2xl p-4 sm:p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl sm:text-base"
              />
            </div>

            <div>
              <label className="block text-xl sm:text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-2xl p-4 sm:p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-xl sm:text-base"
              />
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Settings;