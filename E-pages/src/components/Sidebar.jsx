import React from "react";
import {
  FaHome,
  FaCalendarCheck,
  FaTasks,
  FaCog,
  FaTimes,
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar, searchTerm, setSearchTerm }) => {
  const activeClass = "bg-gradient-to-r from-blue-700 to-purple-700 text-white";

  const baseClass =
    "flex items-center gap-3 p-2 rounded hover:bg-gradient-to-r hover:from-blue-700 hover:to-purple-700 hover:text-white";

  // ✅ Updated nav items to include Messages
  const navItems = [
    { to: "/", icon: <FaHome />, label: "Dashboard" },
    { to: "/attendance", icon: <FaCalendarCheck />, label: "Attendance" },
    { to: "/task", icon: <FaTasks />, label: "Task" },
    { to: "/settings", icon: <FaCog />, label: "Settings" },
  ];

  // Auto-scroll to matched nav item on search
  React.useEffect(() => {
    if (!searchTerm) return;
    const id = `navitem-${searchTerm.toLowerCase()}`;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [searchTerm]);

  return (
    <>
      <div
        className={`
          bg-[#0A1437] text-white w-64 p-6 z-50
          fixed top-0 left-0 h-full
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0 md:z-0
        `}
        style={{ transition: "transform 0.3s ease-in-out" }}
      >
        {/* Close button (mobile only) */}
        <div className="md:hidden flex justify-end mb-4">
          <button onClick={toggleSidebar} aria-label="Close sidebar">
            <FaTimes className="text-white text-2xl" />
          </button>
        </div>

        <SidebarContent
          toggleSidebar={toggleSidebar}
          activeClass={activeClass}
          baseClass={baseClass}
          navItems={navItems}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </div>
    </>
  );
};

const SidebarContent = ({
  toggleSidebar,
  activeClass,
  baseClass,
  navItems,
  searchTerm,
  setSearchTerm,
}) => (
  <>
    {/* User Info */}
    <div className="mb-10">
      <Link
        to="/profile"
        className="flex items-center gap-3 whitespace-nowrap overflow-hidden hover:underline"
      >
        <div className="bg-purple-400 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 cursor-pointer">
          TK
        </div>
        <div className="overflow-hidden flex flex-col cursor-pointer">
          <p className="font-semibold text-sm truncate text-white">
            Tharindu Karunarthna
          </p>
          <p className="text-xs text-gray-300 truncate">
            UI/UX Designer (Employee)
          </p>
        </div>
      </Link>
    </div>

    {/* Navigation Links */}
    <nav className="flex flex-col gap-4 text-lg overflow-y-auto max-h-[calc(100vh-160px)]">
      {navItems.map(({ to, icon, label }) => (
        <NavItem
          key={label}
          id={`navitem-${label.toLowerCase()}`}
          to={to}
          icon={icon}
          label={label}
          toggleSidebar={toggleSidebar}
          activeClass={activeClass}
          baseClass={baseClass}
          isHighlighted={
            searchTerm &&
            label.toLowerCase().startsWith(searchTerm.toLowerCase())
          }
          setSearchTerm={setSearchTerm}
        />
      ))}
    </nav>
  </>
);

const NavItem = ({
  id,
  to,
  icon,
  label,
  toggleSidebar,
  activeClass,
  baseClass,
  isHighlighted,
  setSearchTerm,
}) => {
  const handleLabelDoubleClick = () => {
    if (window.innerWidth < 768) {
      toggleSidebar();
    }
  };

  const highlightStyle = isHighlighted
    ? { background: "linear-gradient(to right, #3b82f6, #9333ea)", color: "white" }
    : {};

  return (
    <NavLink
      id={id}
      to={to}
      className={({ isActive }) => (isActive ? activeClass : baseClass)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        padding: "0.5rem",
        borderRadius: "0.375rem",
        fontWeight: "normal",
        transform: "none",
        transition: "background-color 0.3s ease",
        ...highlightStyle,
      }}
      onClick={() => setSearchTerm(label[0])}
    >
      <span style={{ display: "flex", alignItems: "center" }}>{icon}</span>
      <span
        onDoubleClick={handleLabelDoubleClick}
        className="select-none cursor-pointer"
        style={{ lineHeight: 1, verticalAlign: "middle" }}
      >
        {label}
      </span>
    </NavLink>
  );
};

export default Sidebar;
