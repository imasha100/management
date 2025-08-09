import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for the back button

// Chip Component
const Chip = ({ text, colorClass }) => (
  <span className={`px-3 py-1 rounded-full text-sm ${colorClass}`}>
    {text}
  </span>
);

// TeamCard Component
// Now accepts onEdit and onDelete props
function TeamCard({ team, onEdit, onDelete }) {
  const { id, name, description, members, projects } = team;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 relative">
      {/* Edit and Delete Icons */}
      <div className="absolute top-4 right-4 flex space-x-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-400 hover:text-blue-500 cursor-pointer"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          onClick={() => onEdit(team)} // Pass the entire team object for editing
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-400 hover:text-red-500 cursor-pointer"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          onClick={() => onDelete(id)} // Pass the team ID for deletion
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </div>

      <h2 className="text-xl font-semibold text-gray-800 mb-2">{name}</h2>
      <p className="text-gray-600 text-sm mb-4">{description}</p>

      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Members</h3>
        <div className="flex flex-wrap gap-2">
          {members.map((member, index) => (
            <Chip key={index} text={member} colorClass="bg-purple-200 text-purple-800" />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Projects</h3>
        <div className="flex flex-wrap gap-2">
          {projects.map((project, index) => (
            <Chip key={index} text={project} colorClass="bg-blue-200 text-blue-800" />
          ))}
        </div>
      </div>
    </div>
  );
}

// TeamForm Component (repurposed for both Create and Edit)
// Now accepts 'initialData' and 'onTeamUpdate' props
function TeamForm({ onClose, onTeamCreate, initialData, onTeamUpdate }) {
  const [teamName, setTeamName] = useState(initialData ? initialData.name : '');
  const [description, setDescription] = useState(initialData ? initialData.description : '');
  const [selectedMembers, setSelectedMembers] = useState(initialData ? initialData.members : []);
  const [selectedProjects, setSelectedProjects] = useState(initialData ? initialData.projects : []);

  // UseEffect to update form fields when initialData changes (e.g., when editing a different team)
  useEffect(() => {
    if (initialData) {
      setTeamName(initialData.name);
      setDescription(initialData.description);
      setSelectedMembers(initialData.members);
      setSelectedProjects(initialData.projects);
    } else {
      // Reset form if no initialData (i.e., creating a new team)
      setTeamName('');
      setDescription('');
      setSelectedMembers([]);
      setSelectedProjects([]);
    }
  }, [initialData]);


  // Dummy data for members and projects - in a real app, this would come from an API or context
  const availableMembers = ['Ima Karunathilaka', 'John Doe', 'Lahiru Shehan', 'Lalithya Nayanajith', 'Lahiru Maduranga', 'Nipuni Tharu'];
  const availableProjects = ['Website Redesign', 'Mobile App UI', 'API Development', 'Database Migration', 'Cloud Infrastructure', 'Payment Gateway Integration'];

  const handleMemberChange = (e) => {
    const memberName = e.target.value;
    if (e.target.checked) {
      setSelectedMembers((prev) => [...prev, memberName]);
    } else {
      setSelectedMembers((prev) => prev.filter((member) => member !== memberName));
    }
  };

  const handleProjectChange = (e) => {
    const projectName = e.target.value;
    if (e.target.checked) {
      setSelectedProjects((prev) => [...prev, projectName]);
    } else {
      setSelectedProjects((prev) => prev.filter((project) => project !== projectName));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const teamData = {
      name: teamName,
      description,
      members: selectedMembers,
      projects: selectedProjects,
    };

    if (initialData) {
      // If initialData exists, it's an update operation
      onTeamUpdate({ ...teamData, id: initialData.id }); // Ensure ID is passed for update
    } else {
      // Otherwise, it's a create operation
      onTeamCreate({ ...teamData, id: Date.now() }); // Generate new ID for new team
    }

    onClose(); // Close the form after submission/update
  };

  const formTitle = initialData ? "Edit Team" : "Create New Team";
  const submitButtonText = initialData ? "Update Team" : "Create Team";

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-lg mx-4" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
        {/* Header with Close button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">{formTitle}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit}>
          {/* Team Name */}
          <div className="mb-4">
            <label htmlFor="teamName" className="block text-gray-700 text-sm font-medium mb-2">
              Team Name
            </label>
            <input
              type="text"
              id="teamName"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter team name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label htmlFor="description" className="block text-gray-700 text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              id="description"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y min-h-[80px]"
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          {/* Team Members Selection */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">Team Members</label>
            <div className="border border-gray-300 rounded-md p-3 max-h-60 overflow-y-auto">
              {availableMembers.map((member, index) => (
                <div key={index} className="flex items-center mb-2 last:mb-0">
                  <input
                    type="checkbox"
                    id={`member-${index}`}
                    value={member}
                    checked={selectedMembers.includes(member)}
                    onChange={handleMemberChange}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor={`member-${index}`} className="ml-2 text-gray-700 cursor-pointer">
                    {member}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Assigned Projects Selection */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2">Assigned Projects</label>
            <div className="border border-gray-300 rounded-md p-3 max-h-60 overflow-y-auto">
              {availableProjects.map((project, index) => (
                <div key={index} className="flex items-center mb-2 last:mb-0">
                  <input
                    type="checkbox"
                    id={`project-${index}`}
                    value={project}
                    checked={selectedProjects.includes(project)}
                    onChange={handleProjectChange}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor={`project-${index}`} className="ml-2 text-gray-700 cursor-pointer">
                    {project}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Create/Update Team Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-950 text-white font-semibold py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
          >
            {submitButtonText}
          </button>
        </form>
      </div>
    </div>
  );
}

// ManageTeamsPage Component
function ManageTeamsPage() {
  const navigate = useNavigate(); // Initialize navigate hook
  const [isFormOpen, setIsFormOpen] = useState(false); // State to manage form visibility
  const [teamToEdit, setTeamToEdit] = useState(null); // State to store the team being edited

  // State to hold the list of teams
  const [teams, setTeams] = useState([
    {
      id: 1,
      name: "Frontend Team",
      description: "Responsible for UI/UX development",
      members: ['Ima Karunathilaka', 'Lahiru Shehan'],
      projects: ['Website Redesign', 'Mobile App UI']
    },
    {
      id: 2,
      name: "Backend Team",
      description: "API and database management",
      members: ['John Doe', 'Lalithya Nayanajith', 'Lahiru Maduranga'],
      projects: ['API Development', 'Database Migration']
    }
  ]);

  const handleCreateTeamClick = () => {
    setTeamToEdit(null); // Clear any team being edited
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setTeamToEdit(null); // Clear teamToEdit when form closes
  };

  // Callback function to add a new team
  const addNewTeam = (newTeam) => {
    setTeams((prevTeams) => [...prevTeams, newTeam]);
  };

  // Callback function to update an existing team
  const updateTeam = (updatedTeam) => {
    setTeams((prevTeams) =>
      prevTeams.map((team) => (team.id === updatedTeam.id ? updatedTeam : team))
    );
  };

  // Function to handle editing a team
  const handleEditTeam = (team) => {
    setTeamToEdit(team); // Set the team to be edited
    setIsFormOpen(true); // Open the form
  };

  // Function to handle deleting a team - ADDED CONFIRMATION MESSAGE
  const handleDeleteTeam = (id) => {
    // Display confirmation message before deleting
    const isConfirmed = window.confirm("Are you sure you want to delete this team? This action cannot be undone.");
    
    if (isConfirmed) {
      setTeams((prevTeams) => prevTeams.filter((team) => team.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          {/* Back button icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-800 mr-2 cursor-pointer"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            onClick={() => navigate(-1)} // Go back to the previous page
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <h1 className="text-2xl font-semibold text-gray-800">Manage Teams</h1>
        </div>
        <button
          className="bg-blue-600 hover:bg-blue-950 text-white font-semibold py-2 px-4 rounded-md flex items-center cursor-pointer"
          onClick={handleCreateTeamClick} // Add onClick handler
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Create Team
        </button>
      </header>

      {/* Team Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teams.map((team) => (
          <TeamCard
            key={team.id} // Important for React list rendering
            team={team} // Pass the entire team object
            onEdit={handleEditTeam}
            onDelete={handleDeleteTeam}
          />
        ))}
      </div>

      {/* Render TeamForm conditionally */}
      {isFormOpen && (
        <TeamForm
          onClose={handleCloseForm}
          onTeamCreate={addNewTeam}
          onTeamUpdate={updateTeam} // Pass update function
          initialData={teamToEdit} // Pass data for editing
        />
      )}
    </div>
  );
}

export default ManageTeamsPage;