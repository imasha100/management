import React, { useState } from "react";
import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

// Todo Form Modal
const TaskFormModal = ({ show, onClose, onSubmit, column, users, editingTask }) => {
  const [formData, setFormData] = useState(editingTask || {
    assignedTo: "",
    startDate: "",
    deadline: "",
    priority: "Medium",
    category: "Frontend",
    title: "",
    description: "",
    reviewComment: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (formData.title.trim()) {
      onSubmit(formData, column, editingTask?.id);
      onClose();
    }
  };

  if (!show || (column !== "Todo" && column !== "Review")) return null;

  return (
    <div className="fixed inset-0 bg-gray-200 bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white p-9 rounded-2xl shadow-lg w-[90%] max-w-xl">
        <h2 className="text-xl font-bold mb-4">{editingTask ? "Edit" : "Add"} Task to {column}</h2>

        {column === "Todo" && (
          <>
            <div className="grid grid-cols-2 gap-4 text-xl">
              <select name="assignedTo" value={formData.assignedTo} onChange={handleChange} className="border p-2 rounded-xl">
                <option value="">Select Assignee</option>
                {users.map((user, index) => (
                  <option key={index} value={user}>{user}</option>
                ))}
              </select>
              <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="border p-2 rounded-xl" />
              <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} className="border p-2 rounded-xl" />
              <select name="priority" value={formData.priority} onChange={handleChange} className="border p-2 rounded-xl">
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <select name="category" value={formData.category} onChange={handleChange} className="border p-2 rounded-xl">
                <option>UI</option>
                <option>Frontend</option>
                <option>Backend</option>
                <option>FullStack</option>
              </select>
            </div>
            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="border p-2 rounded-xl mt-4 w-full" />
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="border p-2 rounded-xl mt-2 w-full" />
          </>
        )}

        {column === "Review" && (
          <>
            <select name="assignedTo" value={formData.assignedTo} onChange={handleChange} className="border p-2 rounded-xl w-full mb-4 text-xl">
              <option value="">Select Assignee</option>
              {users.map((user, index) => (
                <option key={index} value={user}>{user}</option>
              ))}
            </select>
            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="border p-2 rounded-xl w-full mb-4 text-xl" />
            <textarea name="reviewComment" value={formData.reviewComment} onChange={handleChange} placeholder="Review Comment" className="border p-2 rounded-xl w-full mb-4 text-xl" />
          </>
        )}

        <div className="flex justify-end mt-4 gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-gray-300 hover:bg-gray-400 cursor-pointer text-xl">Cancel</button>
          <button onClick={handleSubmit} className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-950 cursor-pointer text-xl">{editingTask ? "Update" : "Add"} Task</button>
        </div>
      </div>
    </div>
  );
};

// Task Column
const TaskColumn = ({ title, count, tasks, onAdd, onEdit, onDelete }) => (
  <div className="flex-1 bg-gray-50 p-4 rounded-lg min-w-[250px]">
    <div className="flex justify-between items-center mb-3">
      <div className="flex items-center gap-2">
        <button
          onClick={() => (title === "Todo" || title === "Review") && onAdd(title)}
          className={`text-xl font-bold ${title === "Todo" || title === "Review" ? "text-blue-600 hover:text-blue-800 cursor-pointer" : "text-gray-300 cursor-not-allowed"}`}
          title={`Add Task to ${title}`}
        >
          +
        </button>
        <h2 className="font-semibold text-gray-700 text-lg md:text-base">{title}</h2>
      </div>
      <span className="text-sm bg-blue-100 text-blue-600 px-2 py-1 rounded-full">{count}</span>
    </div>

    <div className="space-y-3">
      {tasks.map((task, idx) => (
        <div key={task.id} className="bg-white p-3 rounded shadow border border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-base md:text-sm text-gray-800">{task.title}</h3>
            <div className="flex gap-2">
              <button onClick={() => onEdit(title, task)}><FaEdit className="text-blue-600 hover:text-blue-800 cursor-pointer" /></button>
              <button onClick={() => onDelete(title, task.id)}><FaTrash className="text-red-600 hover:text-red-800 cursor-pointer" /></button>
            </div>
          </div>

          {title === "Review" && task.reviewComment && (
            <p className="text-sm text-purple-700 mt-1 italic">Review: {task.reviewComment}</p>
          )}

          {title !== "Review" && (
            <>
              <p className="text-sm text-gray-600">{task.description}</p>
              <p className="text-xs italic text-blue-500 mt-1">{task.category}</p>
              <p className="text-xs text-gray-400">Assigned to: {task.assignedTo || "N/A"}</p>
              <p className="text-xs text-gray-400">
                {task.startDate && `Start: ${task.startDate}`} {task.deadline && `| Deadline: ${task.deadline}`}
              </p>
              <span className={`text-xs font-medium px-2 py-1 rounded ${
                task.priority === "High" ? "bg-red-100 text-red-600"
                : task.priority === "Medium" ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-600"}`}>
                {task.priority || "N/A"}
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  </div>
);

// Main TaskBoard Component
const TaskBoard = () => {
  const [taskData, setTaskData] = useState({
    todo: [],
    inprogress: [],
    review: [],
    done: [],
  });

  const [showModal, setShowModal] = useState(false);
  const [activeColumn, setActiveColumn] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const users = ["Lalithya", "Imasha Karunathilaka", "John Doe", "Lahiru", "Sarah"];

  const filterTasks = (tasks) =>
    tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.reviewComment?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = priorityFilter === "All" || task.priority === priorityFilter;
      const matchesCategory = categoryFilter === "All" || task.category === categoryFilter;
      return matchesSearch && matchesPriority && matchesCategory;
    });

  const handleSubmitTask = (task, column, idToEdit = null) => {
    const key = column.toLowerCase().replace(/\s/g, "");
    const updatedTask = {
      ...task,
      id: idToEdit ?? Date.now(),
    };

    setTaskData((prev) => ({
      ...prev,
      [key]: idToEdit
        ? prev[key].map((t) => (t.id === idToEdit ? updatedTask : t))
        : [...prev[key], updatedTask],
    }));

    setShowModal(false);
    setShowOptions(false);
    setActiveColumn(null);
    setEditingTask(null);
  };

  const handleEditTask = (column, task) => {
    setActiveColumn(column);
    setEditingTask(task);
    setShowModal(true);
  };

  const handleDeleteTask = (column, id) => {
    const key = column.toLowerCase().replace(/\s/g, "");
    setTaskData((prev) => ({
      ...prev,
      [key]: prev[key].filter((t) => t.id !== id),
    }));
  };

  const totalTasks = Object.values(taskData).reduce((acc, arr) => acc + arr.length, 0);
  const doneTasks = taskData.done.length;
  const completedPercent = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
  const highPriorityCount = Object.values(taskData).flat().filter((task) => task.priority === "High").length;

  return (
    <div className="flex flex-col p-4 md:p-8 gap-6 bg-gray-100 min-h-screen">
      <TaskFormModal
        show={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingTask(null);
        }}
        onSubmit={handleSubmitTask}
        column={activeColumn}
        users={users}
        editingTask={editingTask}
      />

      <div className="flex flex-col items-start relative">
        <h1 className="text-3xl md:text-2xl font-bold mb-4">Task Board</h1>

        <div className="relative">
          <button
            onClick={() => setShowOptions((prev) => !prev)}
            className="flex items-center px-4 py-2 bg-blue-700 text-white rounded-md shadow-md hover:bg-blue-950 cursor-pointer"
          >
            <span className="text-2xl mr-2">+</span> New Task
          </button>

          {showOptions && (
            <div className="absolute mt-2 bg-white rounded-md shadow-lg z-10 w-48">
              <button
                onClick={() => {
                  setActiveColumn("Todo");
                  setShowModal(true);
                  setEditingTask(null);
                  setShowOptions(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-500 cursor-pointer"
              >
                Add Todo Task
              </button>
              <button
                onClick={() => {
                  setActiveColumn("Review");
                  setShowModal(true);
                  setEditingTask(null);
                  setShowOptions(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-500 cursor-pointer"
              >
                Add Review Task
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { title: "Total Tasks", icon: <FaTasks />, color: "blue", count: totalTasks },
          { title: "Completed", icon: <FaCheckCircle />, color: "green", count: `${completedPercent}%` },
          { title: "Overdue", icon: <FaClock />, color: "red", count: 0 },
          { title: "High Priority", icon: <FaExclamationTriangle />, color: "yellow", count: highPriorityCount },
        ].map((item, i) => (
          <div key={i} className="bg-white p-7 rounded-3xl shadow flex flex-col items-start">
            <div className="flex items-center gap-2 w-full">
              <span className="text-gray-600 text-base">{item.title}</span>
              <div className={`ml-auto w-10 h-10 rounded-full border-2 border-${item.color}-600 flex items-center justify-center`}>
                {React.cloneElement(item.icon, { className: `text-${item.color}-600 text-xl` })}
              </div>
            </div>
            <span className={`font-bold text-${item.color}-600 text-2xl mt-0`}>{item.count}</span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <input type="text" placeholder="Search tasks..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full sm:w-1/2 px-4 py-2 border border-gray-300 rounded-md shadow-sm" />
        <div className="flex gap-4 w-full sm:w-auto">
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="border px-4 py-2 rounded-md text-sm shadow-sm cursor-pointer">
            <option>All Priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="border px-4 py-2 rounded-md text-sm shadow-sm cursor-pointer">
            <option>All Categories</option>
            <option>UI</option>
            <option>Frontend</option>
            <option>Backend</option>
            <option>FullStack</option>
          </select>
        </div>
      </div>

      {/* Columns */}
      <div className="flex flex-col sm:flex-row gap-4 overflow-x-auto pb-4">
        {["Todo", "In Progress", "Review", "Done"].map((col) => (
          <TaskColumn
            key={col}
            title={col}
            count={filterTasks(taskData[col.toLowerCase().replace(/\s/g, "")]).length}
            tasks={filterTasks(taskData[col.toLowerCase().replace(/\s/g, "")])}
            onAdd={(columnName) => {
              setActiveColumn(columnName);
              setShowModal(true);
              setEditingTask(null);
              setShowOptions(false);
            }}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskBoard;

