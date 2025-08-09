import React, { useState } from "react";
import {
  FaUserCircle,
  FaSearch,
  FaBars,
  FaEnvelope,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = ({ toggleSidebar, onSearchChange }) => {
  const [searchValue, setSearchValue] = useState("");

  const handleChange = (e) => {
    const val = e.target.value;
    setSearchValue(val);
    onSearchChange(val);
  };

  return (
    <header className="w-full bg-white shadow-sm border-b px-4 py-3 flex justify-between items-center z-40">
      <div className="flex items-center gap-4 flex-1">
        {/* Mobile menu toggle */}
        <button className="md:hidden" onClick={toggleSidebar}>
          <FaBars className="text-2xl text-gray-600" />
        </button>

        {/* Search input */}
        <div className="flex items-center border rounded-md px-3 py-2 bg-gray-50 flex-1 max-w-full md:max-w-2xl">
          <FaSearch className="text-gray-500 text-md mr-3" />
          <input
            type="text"
            placeholder="Search..."
            className="outline-none bg-transparent text-gray-700 placeholder-gray-400 w-full"
            value={searchValue}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Icons on the right */}
      <div className="flex items-center gap-6 ml-8">
        <Link to="/messages" aria-label="Messages">
          <FaEnvelope className="text-3xl text-gray-500 hover:text-blue-600 transition cursor-pointer" />
        </Link>

        <Link to="/profile" aria-label="Profile">
          <FaUserCircle className="text-3xl text-gray-500 hover:text-blue-600 transition cursor-pointer" />
        </Link>
      </div>
    </header>
  );
};

export default Header;
