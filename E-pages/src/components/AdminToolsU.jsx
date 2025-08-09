import React, { useState, useEffect } from "react";
import { Edit, Trash, Search } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faBuilding, faBriefcase } from "@fortawesome/free-solid-svg-icons";

const initialDepartments = [
  { name: "UI/UX Department", employees: 0 }, // Initialize employees to 0, will be calculated
  { name: "Development Department", employees: 0 },
  { name: "Gaming Department", employees: 0 },
  { name: "Marketing Department", employees: 0 },
];

// Initial roles based on your provided availableRoles
const initialRoles = [
  { name: "UI/UX Designer", users: 0 },
  { name: "Frontend Developer", users: 0 },
  { name: "Backend Developer", users: 0 },
  { name: "Full-stack Developer", users: 0 },
  { name: "QA Engineer", users: 0 },
  { name: "Project Manager", users: 0 },
  { name: "Marketing Specialist", users: 0 },
  { name: "HR Manager", users: 0 },
  { name: "Game Developer", users: 0 },
];

const initialUsers = [
  {
    id: 1,
    name: "Semitha Rukshan",
    email: "semitharukshan+uiux@gmail.com",
    role: "UI/UX Designer",
    department: "UI/UX",
    status: "Active",
    lastActive: "9/6/2025, 10.00 AM",
    photo: null,
  },
  {
    id: 2,
    name: "Imasha Karunathilaka",
    email: "imashakarunathilaka@gmail.com",
    role: "Frontend Developer",
    department: "Development",
    status: "Active",
    lastActive: "9/6/2025, 10.40 AM",
    photo: null,
  },
  {
    id: 3,
    name: "Nipuni Presadi",
    email: "nipuni123@gmail.com",
    role: "Backend Developer",
    department: "Development",
    status: "Inactive",
    lastActive: "9/5/2025, 5.20 PM",
    photo: null,
  },
];

const availableDepartmentNames = [
  "UI/UX Department",
  "Development Department",
  "Gaming Department",
  "Marketing Department",
  "Human Resources Department",
  "Sales Department",
  "Finance Department",
];

// Define a list of available role names for the combobox
const availableRoleNames = [
  "UI/UX Designer",
  "Frontend Developer",
  "Backend Developer",
  "Full-stack Developer",
  "QA Engineer",
  "Project Manager",
  "Marketing Specialist",
  "HR Manager",
  "Game Developer",
  "Data Scientist",
  "DevOps Engineer",
  "Product Owner",
];

const AdminTools = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState(initialUsers);
  const [departments, setDepartments] = useState(initialDepartments);
  const [roles, setRoles] = useState(initialRoles); // New state for roles

  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "",
    department: "",
    status: "Active",
    photo: null,
  });

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmMessage, setConfirmMessage] = useState("");

  // Department logic
  const [showDeptForm, setShowDeptForm] = useState(false);
  const [deptFormData, setDeptFormData] = useState({ name: "" });
  const [editDeptIndex, setEditDeptIndex] = useState(null);

  // Role logic
  const [showRoleForm, setShowRoleForm] = useState(false);
  const [roleFormData, setRoleFormData] = useState({ name: "" });
  const [editRoleIndex, setEditRoleIndex] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  // State to control if the user wants to add a custom role name
  const [isCustomRole, setIsCustomRole] = useState(false);

  // Calculate employee count for departments and user count for roles
  useEffect(() => {
    const updatedDepartments = departments.map((dept) => {
      const employees = users.filter((user) => user.department === dept.name.replace(" Department", "")).length;
      return { ...dept, employees };
    });
    setDepartments(updatedDepartments);

    const updatedRoles = roles.map((role) => {
      const usersCount = users.filter((user) => user.role === role.name).length;
      return { ...role, users: usersCount };
    });
    setRoles(updatedRoles);
  }, [users]); // Recalculate whenever users change

  const filteredUsers = users.filter(
    (user) =>
      (user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedRole ? user.role === selectedRole : true)
  );

  const openAddUserModal = () => {
    setNewUser({
      name: "",
      email: "",
      role: "",
      department: "",
      status: "Active",
      photo: null,
    });
    setEditMode(false);
    setPhotoFile(null);
    setShowAddUserModal(true);
  };

  const openEditUserModal = (user) => {
    setNewUser({ ...user });
    setEditUserId(user.id);
    setEditMode(true);
    setPhotoFile(null);
    setShowAddUserModal(true);
  };

  const deleteUser = (id) => {
    setConfirmMessage("Are you sure you want to delete this user?");
    setConfirmAction(() => () => {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setShowConfirmModal(false);
    });
    setShowConfirmModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      setNewUser((prev) => ({ ...prev, photo: URL.createObjectURL(file) }));
    }
  };

  const handleSubmitUser = (e) => {
    e.preventDefault();

    const userToSubmit = {
      ...newUser,
      lastActive: new Date().toLocaleString(),
    };

    if (editMode) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editUserId ? { ...userToSubmit, id: editUserId } : u
        )
      );
    } else {
      setUsers((prev) => [...prev, { ...userToSubmit, id: Date.now() }]);
    }

    setShowAddUserModal(false);
    setEditUserId(null);
    setEditMode(false);
    setPhotoFile(null);
  };

  // Department functions
  const handleDeptFormChange = (e) => {
    const { name, value } = e.target;
    setDeptFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddOrEditDepartment = () => {
    setShowDeptForm(true);
    setDeptFormData({ name: "" });
    setEditDeptIndex(null);
  };

  const handleEditDepartment = (index) => {
    setShowDeptForm(true);
    setDeptFormData(departments[index]);
    setEditDeptIndex(index);
  };

  const handleSubmitDepartment = (e) => {
    e.preventDefault();
    const dept = {
      name: deptFormData.name.trim(), // Trim whitespace from role name
      employees: 0, // Employees will be recalculated by useEffect
    };

    if (!dept.name) {
      alert("Department name cannot be empty!");
      return;
    }

    if (editDeptIndex !== null) {
      const updated = [...departments];
      updated[editDeptIndex] = dept;
      setDepartments(updated);
    } else {
      // Check if department name already exists before adding
      if (departments.some(d => d.name.toLowerCase() === dept.name.toLowerCase())) {
        alert("Department with this name already exists!");
        return;
      }
      setDepartments((prev) => [...prev, dept]);
    }

    setShowDeptForm(false);
    setDeptFormData({ name: "" });
    setEditDeptIndex(null);
  };

  const deleteDepartment = (index) => {
    setConfirmMessage(
      `Are you sure you want to delete the department "${departments[index].name}"? This will not remove users from this department.`
    );
    setConfirmAction(() => () => {
      setDepartments((prev) => prev.filter((_, i) => i !== index));
      setShowConfirmModal(false);
    });
    setShowConfirmModal(true);
  };

  // Role functions
  const handleRoleFormChange = (e) => {
    const { name, value } = e.target;
    if (value === "add_custom_role") {
      setIsCustomRole(true);
      setRoleFormData((prev) => ({ ...prev, name: "" })); // Clear name when switching to custom
    } else {
      setIsCustomRole(false);
      setRoleFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCustomRoleInputChange = (e) => {
    setRoleFormData((prev) => ({ ...prev, name: e.target.value }));
  };

  const handleAddOrEditRole = () => {
    setShowRoleForm(true);
    setRoleFormData({ name: "" });
    setEditRoleIndex(null);
    setIsCustomRole(false); // Reset custom role flag
  };

  const handleEditRole = (index) => {
    setShowRoleForm(true);
    setRoleFormData(roles[index]);
    setEditRoleIndex(index);
    setIsCustomRole(false); // When editing, assume it's an existing role, not custom
  };

  const handleSubmitRole = (e) => {
    e.preventDefault();
    const role = {
      name: roleFormData.name.trim(), // Trim whitespace from role name
      users: 0, // Users will be recalculated by useEffect
    };

    if (!role.name) {
      alert("Role name cannot be empty!");
      return;
    }

    if (editRoleIndex !== null) {
      const updated = [...roles];
      updated[editRoleIndex] = role;
      setRoles(updated);
    } else {
      // Check if role name already exists before adding
      if (roles.some(r => r.name.toLowerCase() === role.name.toLowerCase())) {
        alert("Role with this name already exists!");
        return;
      }
      setRoles((prev) => [...prev, role]);
    }

    setShowRoleForm(false);
    setRoleFormData({ name: "" });
    setEditRoleIndex(null);
    setIsCustomRole(false);
  };

  const deleteRole = (index) => {
    setConfirmMessage(
      `Are you sure you want to delete the role "${roles[index].name}"? Users assigned to this role will lose their role association.`
    );
    setConfirmAction(() => () => {
      const roleToDelete = roles[index].name;
      // Also update users who have this role to have no role or a default role
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.role === roleToDelete ? { ...user, role: "" } : user
        )
      );
      setRoles((prev) => prev.filter((_, i) => i !== index));
      setShowConfirmModal(false);
    });
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    if (confirmAction) {
      confirmAction();
    }
  };

  const handleCancelConfirm = () => {
    setShowConfirmModal(false);
    setConfirmAction(null);
    setConfirmMessage("");
  };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen p-4 sm:p-6">
      <h2 className="text-2xl font-semibold mb-4">Admin Tools</h2>

      <div className="bg-white rounded-md p-4 sm:p-6 shadow">
        {/* Tabs */}
        <div className="flex border-b mb-6 overflow-x-auto cursor-pointer">
          <button
            onClick={() => { setActiveTab("users"); setSelectedRole(null); setSearchQuery("");}}
            className={`px-4 py-2 whitespace-nowrap font-medium flex items-center gap-2 ${
              activeTab === "users"
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-600"
            }`}
          >
            <FontAwesomeIcon icon={faUser} />
            Users
          </button>
          <button
            onClick={() => { setActiveTab("department"); setSelectedRole(null); setSearchQuery("");}}
            className={`px-4 py-2 whitespace-nowrap font-medium flex items-center gap-2 ${
              activeTab === "department"
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-600"
            }`}
          >
            <FontAwesomeIcon icon={faBuilding} />
            Department
          </button>
          <button
            onClick={() => { setActiveTab("roles"); setSelectedRole(null); setSearchQuery("");}}
            className={`px-4 py-2 whitespace-nowrap font-medium flex items-center gap-2 ${
              activeTab === "roles"
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-600"
            }`}
          >
            <FontAwesomeIcon icon={faBriefcase} />
            Roles
          </button>
        </div>

        {/* USERS */}
        {activeTab === "users" && (
          <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3 border p-4 rounded-md bg-gray-50">
              <div className="relative w-full sm:w-1/2">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search users..."
                  className="w-full pl-10 pr-4 py-2 border rounded-md text-sm sm:text-base bg-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button
                onClick={openAddUserModal}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-blue-950 w-full sm:w-auto cursor-pointer"
              >
                + Add Users
              </button>
            </div>
            {selectedRole && (
              <div className="mb-4 text-lg font-medium text-gray-700">
                Showing users for role: <span className="text-indigo-600">{selectedRole}</span>
                <button
                  onClick={() => setSelectedRole(null)}
                  className="ml-4 text-sm text-red-500 hover:underline"
                >
                  (Clear Filter)
                </button>
              </div>
            )}

            {/* Table for desktop */}
            <div className="overflow-x-auto border border-gray-300 rounded-2xl hidden sm:block">
              <table className="min-w-full bg-white text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left px-4 py-2">Name</th>
                    <th className="text-left px-4 py-2">Role</th>
                    <th className="text-left px-4 py-2">Department</th>
                    <th className="text-left px-4 py-2">Status</th>
                    <th className="text-left px-4 py-2">Last Active</th>
                    <th className="text-left px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((u) => (
                      <tr key={u.id} className="border-t hover:bg-gray-50">
                        <td className="px-4 py-2 flex items-center gap-2">
                          {u.photo ? (
                            <img
                              src={u.photo}
                              alt={u.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-8 h-8 bg-gray-300 rounded-full" />
                          )}
                          <div>
                            <p>{u.name}</p>
                            <p className="text-xs text-gray-500">{u.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-2">{u.role}</td>
                        <td className="px-4 py-2">{u.department}</td>
                        <td className="px-4 py-2">
                          <span
                            className={`px-2 py-1 text-xs rounded-full font-medium ${
                              u.status === "Active"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="px-4 py-2">{u.lastActive}</td>
                        <td className="px-4 py-2">
                          <div className="flex gap-2">
                            <Edit
                              className="w-4 h-4 text-blue-600 cursor-pointer"
                              onClick={() => openEditUserModal(u)}
                            />
                            <Trash
                              className="w-4 h-4 text-red-600 cursor-pointer"
                              onClick={() => deleteUser(u.id)}
                            />
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4 text-gray-500">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Card view for mobile */}
            <div className="sm:hidden space-y-4">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u) => (
                  <div key={u.id} className="bg-white p-4 rounded-xl shadow border">
                    <div className="flex items-center gap-3">
                      {u.photo ? (
                        <img
                          src={u.photo}
                          alt={u.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-gray-300 rounded-full" />
                      )}
                      <div>
                        <p className="font-semibold">{u.name}</p>
                        <p className="text-sm text-gray-500">{u.email}</p>
                      </div>
                    </div>
                    <p className="mt-2 text-sm">
                      <strong>Role:</strong> {u.role}
                    </p>
                    <p className="text-sm">
                      <strong>Department:</strong> {u.department}
                    </p>
                    <p className="text-sm">
                      <strong>Status:</strong>{" "}
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          u.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.status}
                      </span>
                    </p>
                    <p className="text-sm">
                      <strong>Last Active:</strong> {u.lastActive}
                    </p>
                    <div className="flex gap-4 mt-3">
                      <button
                        className="text-blue-600 flex items-center gap-1"
                        onClick={() => openEditUserModal(u)}
                      >
                        <Edit className="w-4 h-4" /> Edit
                      </button>
                      <button
                        className="text-red-600 flex items-center gap-1"
                        onClick={() => deleteUser(u.id)}
                      >
                        <Trash className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-gray-500">No users found.</div>
              )}
            </div>
          </>
        )}

        {/* DEPARTMENTS TAB */}
        {activeTab === "department" && (
          <>
            <div className="flex justify-end mb-6">
              <button
                onClick={handleAddOrEditDepartment}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-blue-950 cursor-pointer"
              >
                + Add Departments
              </button>
            </div>

            {showDeptForm && (
              <form
                onSubmit={handleSubmitDepartment}
                className="mb-6 bg-gray-100 p-4 rounded-lg space-y-3"
              >
                {/* Replaced select with input for department name */}
                <input
                  name="name"
                  type="text"
                  placeholder="Enter Department Name"
                  value={deptFormData.name}
                  onChange={handleDeptFormChange}
                  required
                  className="w-full border px-3 py-2 rounded-md"
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowDeptForm(false)}
                    className="px-4 py-2 border rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md cursor-pointer"
                  >
                    {editDeptIndex !== null ? "Update" : "Add"}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.length > 0 ? (
                departments.map((dept, i) => (
                  <div key={i} className="bg-white border p-4 rounded-md shadow">
                    <h4 className="text-lg font-semibold">{dept.name}</h4>
                    <p className="text-gray-500">{dept.employees} Employees</p>
                    <div className="flex gap-3 mt-3">
                      <button
                        onClick={() => handleEditDepartment(i)}
                        className="text-blue-600 flex items-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-4 h-4" /> Edit
                      </button>
                      <button
                        onClick={() => deleteDepartment(i)}
                        className="text-red-600 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-4 text-gray-500">No departments added yet.</div>
              )}
            </div>
          </>
        )}

        {/* ROLES TAB */}
        {activeTab === "roles" && (
          <>
            <div className="flex justify-end mb-6">
              <button
                onClick={handleAddOrEditRole}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-blue-950 cursor-pointer"
              >
                + Add Role
              </button>
            </div>

            {showRoleForm && (
              <form
                onSubmit={handleSubmitRole}
                className="mb-6 bg-gray-100 p-4 rounded-lg space-y-3"
              >
                {/* ComboBox for Role Name */}
                {!isCustomRole ? (
                  <select
                    name="name"
                    value={roleFormData.name}
                    onChange={handleRoleFormChange}
                    required
                    className="w-full border px-3 py-2 rounded-md"
                  >
                    <option value="" disabled>
                      Select an existing Role or add a new one
                    </option>
                    {/* Map over availableRoleNames to create options */}
                    {availableRoleNames.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                    <option value="add_custom_role">
                      --- Add New Role ---
                    </option>
                  </select>
                ) : (
                  <input
                    name="name"
                    type="text"
                    placeholder="Enter new Role Name"
                    value={roleFormData.name}
                    onChange={handleCustomRoleInputChange}
                    required
                    className="w-full border px-3 py-2 rounded-md"
                  />
                )}
                {isCustomRole && (
                    <button
                        type="button"
                        onClick={() => {
                            setIsCustomRole(false);
                            setRoleFormData({ name: "" }); // Clear input when canceling custom
                        }}
                        className="text-sm text-gray-500 hover:underline mt-1"
                    >
                        Back to pre-defined roles
                    </button>
                )}


                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowRoleForm(false)}
                    className="px-4 py-2 border rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md cursor-pointer"
                  >
                    {editRoleIndex !== null ? "Update" : "Add"}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {roles.length > 0 ? (
                roles.map((role, i) => (
                  <div key={i} className="bg-white border p-4 rounded-md shadow">
                    <h4 className="text-lg font-semibold cursor-pointer text-indigo-600 hover:underline" onClick={() => {
                        setActiveTab("users");
                        setSelectedRole(role.name);
                        setSearchQuery("");
                      }}>
                      {role.name}
                    </h4>
                    <p className="text-gray-500">{role.users} Users</p>
                    <div className="flex gap-3 mt-3">
                      <button
                        onClick={() => handleEditRole(i)}
                        className="text-blue-600 flex items-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-4 h-4" /> Edit
                      </button>
                      <button
                        onClick={() => deleteRole(i)}
                        className="text-red-600 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-4 text-gray-500">No roles added yet.</div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Add/Edit User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 px-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-lg relative">
            <h3 className="text-xl font-semibold mb-4">
              {editMode ? "Edit User" : "Add New User"}
            </h3>
            <form onSubmit={handleSubmitUser} className="space-y-4">
              <input
                name="name"
                type="text"
                placeholder="Name"
                value={newUser.name}
                onChange={handleInputChange}
                required
                className="w-full border px-3 py-2 rounded-md"
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={newUser.email}
                onChange={handleInputChange}
                required
                className="w-full border px-3 py-2 rounded-md"
              />
              <select
                name="role"
                value={newUser.role}
                onChange={handleInputChange}
                required
                className="w-full border px-3 py-2 rounded-md"
              >
                <option value="" disabled>
                  Select a Role
                </option>
                {roles.map((role) => ( // Use the 'roles' state here
                  <option key={role.name} value={role.name}>
                    {role.name}
                  </option>
                ))}
              </select>

              <select
                name="department"
                value={newUser.department}
                onChange={handleInputChange}
                required
                className="w-full border px-3 py-2 rounded-md"
              >
                <option value="" disabled>
                  Select a Department
                </option>
                {departments.map((dept) => (
                  <option key={dept.name} value={dept.name.replace(" Department", "")}>
                    {dept.name}
                  </option>
                ))}
              </select>

              <select
                name="status"
                value={newUser.status}
                onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded-md"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Profile Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full"
                />
                {newUser.photo && (
                  <img
                    src={newUser.photo}
                    alt="Preview"
                    className="w-16 h-16 rounded-full mt-2 object-cover"
                  />
                )}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 border rounded-md cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md cursor-pointer"
                >
                  {editMode ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 px-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-sm relative">
            <h3 className="text-xl font-semibold mb-4">Confirm Action</h3>
            <p className="mb-6">{confirmMessage}</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancelConfirm}
                className="px-4 py-2 border rounded-md bg-gray-200 text-gray-800 hover:bg-gray-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-950 cursor-pointer"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTools;