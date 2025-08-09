import React, { useState } from "react";
import {
  FaTasks,
  FaCheckCircle,
  FaExclamationTriangle,
  FaFire,
  FaSearch,
} from "react-icons/fa";

const EmployeeTask = () => {
  const initialSections = [
    {
      label: "Todo",
      tasks: [
        {
          title: "Update dashboard page",
          priority: "High",
          category: "Frontend",
          description: "Update the dashboard with new graphs and metrics.",
        },
        {
          title: "Fix login bug",
          priority: "Medium",
          category: "Backend",
          description: "Resolve login failures on Firefox.",
        },
        {
          title: "Design new icons",
          priority: "Low",
          category: "UI/UX",
          description: "Create new icons for notifications panel.",
        },
      ],
    },
    {
      label: "In Progress",
      tasks: [
        {
          title: "Create hero section",
          priority: "High",
          category: "Frontend",
          description: "Build hero section with animations and responsive design.",
        },
      ],
    },
    {
      label: "Review",
      tasks: [
        {
          title: "Check the features",
          priority: "Medium",
          category: "QA",
          description: "Review new features implemented in the last sprint.",
        },
      ],
    },
    {
      label: "Done",
      tasks: [
        {
          title: "Deploy website",
          priority: "Low",
          category: "Full Stack",
          description: "Deploy latest version to production.",
        },
      ],
    },
  ];

  const [sections, setSections] = useState(initialSections);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("All Priorities");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const priorityOptions = ["High", "Medium", "Low"];
  const categoryOptions = ["UI/UX", "Backend", "Frontend", "Full Stack", "QA"];

  // We no longer need modal or editing state:
  // const [modalOpen, setModalOpen] = useState(false);
  // const [currentSection, setCurrentSection] = useState("Todo");
  // const [isEditing, setIsEditing] = useState(false);
  // const [currentTask, setCurrentTask] = useState({ title: "", priority: "Low", category: "Frontend", description: "" });

  const deleteTask = (sectionLabel, task) => {
    if (sectionLabel !== "Done") return;
    const updatedSections = sections.map((section) => {
      if (section.label === sectionLabel) {
        return {
          ...section,
          tasks: section.tasks.filter((t) => t !== task),
        };
      }
      return section;
    });
    setSections(updatedSections);
  };

  const moveTask = (fromLabel, toLabel, task) => {
    if (fromLabel === toLabel) return;

    const updatedSections = sections.map((section) => {
      if (section.label === fromLabel) {
        return {
          ...section,
          tasks: section.tasks.filter((t) => t !== task),
        };
      }
      if (section.label === toLabel) {
        return {
          ...section,
          tasks: [...section.tasks, task],
        };
      }
      return section;
    });

    setSections(updatedSections);
  };

  const filteredSections = sections.map(({ label, tasks }) => ({
    label,
    tasks: tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority =
        selectedPriority === "All Priorities" || task.priority === selectedPriority;
      const matchesCategory =
        selectedCategory === "All Categories" || task.category === selectedCategory;
      return matchesSearch && matchesPriority && matchesCategory;
    }),
  }));

  return (
    <div className="min-h-screen flex flex-col p-4 pt-2 bg-gray-50">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
        <h2 className="text-black font-serif text-2xl font-extrabold">Task Board</h2>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <StatCard title="Total Tasks" count={sections.reduce((acc, s) => acc + s.tasks.length, 0)} icon={<FaTasks />} color="blue" />
        <StatCard title="Completed" count="30%" icon={<FaCheckCircle />} color="green" />
        <StatCard title="Overdue" count="0" icon={<FaExclamationTriangle />} color="yellow" />
        <StatCard
          title="High Priority"
          count={sections.reduce((acc, s) => acc + s.tasks.filter((t) => t.priority === "High").length, 0)}
          icon={<FaFire />}
          color="red"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center mb-6 gap-4 justify-between">
        <div className="relative w-full sm:w-1/3">
          <FaSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            className="pl-10 pr-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-4">
          <select className="py-2 px-3 border rounded-md" value={selectedPriority} onChange={(e) => setSelectedPriority(e.target.value)}>
            <option>All Priorities</option>
            {priorityOptions.map((priority) => <option key={priority}>{priority}</option>)}
          </select>

          <select className="py-2 px-3 border rounded-md" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option>All Categories</option>
            {categoryOptions.map((category) => <option key={category}>{category}</option>)}
          </select>
        </div>
      </div>

      {/* Sections */}
      <div className="relative flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="absolute top-0 bottom-0 w-px bg-gray-300 hidden sm:block" style={{ left: `${(i * 100) / 4}%` }} />
        ))}

        {filteredSections.map(({ label, tasks }) => (
          <div key={label} className="flex flex-col">
            <div className="flex items-center mb-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-gray-700">
                <span className="capitalize">{label}</span>
                <span className="text-xs font-bold text-gray-500 px-2 py-1 rounded-full bg-gray-200">{tasks.length}</span>
              </div>
              {/* Remove add button for all sections, as you requested "remove form" */}
            </div>

            <div className="bg-white p-4 rounded-lg shadow min-h-[300px] space-y-4">
              {tasks.map((task, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg relative shadow hover:shadow-md transition cursor-default"
                  // Disable editing modal for In Progress and Done by removing onClick
                  // Only Todo and Review had modals, now remove all modal triggers
                >
                  <h3 className="text-base font-semibold">{task.title}</h3>
                  <p className="text-xs text-gray-500 mb-1">{task.category}</p>
                  <span
                    className={`text-xs mb-1 font-semibold px-2 py-1 rounded-full 
                    ${task.priority === "High" ? "bg-red-100 text-red-700" : ""}
                    ${task.priority === "Medium" ? "bg-yellow-100 text-yellow-700" : ""}
                    ${task.priority === "Low" ? "bg-green-100 text-green-700" : ""}`}
                  >
                    {task.priority}
                  </span>
                  <p className="text-sm mt-2">{task.description}</p>

                  {/* Task movement buttons */}
                  <div className="mt-3 flex gap-2 flex-wrap text-xs font-medium">
                    {label === "Todo" && (
                      <button
                        onClick={() => moveTask("Todo", "In Progress", task)}
                        className="px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition"
                      >
                        Move to Progress
                      </button>
                    )}
                    {label === "In Progress" && (
                      <>
                        <button
                          onClick={() => moveTask("In Progress", "Todo", task)}
                          className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200 transition"
                        >
                          Move to Todo
                        </button>
                        <button
                          onClick={() => moveTask("In Progress", "Review", task)}
                          className="px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition"
                        >
                          Move to Review
                        </button>
                      </>
                    )}
                    {label === "Review" && (
                      <button
                        onClick={() => moveTask("Review", "Done", task)}
                        className="px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition"
                      >
                        Move to Done
                      </button>
                    )}
                  </div>

                  {/* Delete button only in Done */}
                  {label === "" && (
                    <button
                      onClick={() => deleteTask(label, task)}
                      className="absolute top-2 right-2 text-red-500 font-bold text-lg hover:text-red-700"
                      title="Delete Task"
                    >
                      &times;
                    </button>
                  )}
                </div>
              ))}
              {tasks.length === 0 && <p className="text-center text-gray-400">No tasks here.</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatCard = ({ title, count, icon, color }) => {
  const colorClasses = {
    blue: {
      bg: "bg-blue-100",
      text: "text-blue-500",
    },
    green: {
      bg: "bg-green-100",
      text: "text-green-500",
    },
    yellow: {
      bg: "bg-yellow-100",
      text: "text-yellow-500",
    },
    red: {
      bg: "bg-red-100",
      text: "text-red-500",
    },
  };

  const selectedColor = colorClasses[color] || { bg: "bg-gray-100", text: "text-gray-500" };

  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-bold">{count}</p>
      </div>
      <div className={`${selectedColor.text} p-3 rounded-full ${selectedColor.bg} text-2xl`}>
        {icon}
      </div>
    </div>
  );
};

export default EmployeeTask;
