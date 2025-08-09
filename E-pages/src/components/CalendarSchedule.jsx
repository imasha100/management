import React, { useState } from "react";
import { FaFlag, FaInfoCircle, FaTimes, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAYS_IN_MONTH = 30;

const CalendarSchedule = () => {
  const navigate = useNavigate(); // Initialize useNavigate hook

  const [projects] = useState([
    { id: 1, name: "Student Management System" },
    { id: 2, name: "Fast Food Restaurant Site" },
    { id: 3, name: "Library Management App" },
    { id: 4, name: "Season tickets" },
  ]);

  const [marks, setMarks] = useState({
    5: {
      type: "enddate",
      label: "Deadline",
      projectId: 1,
      color: "bg-yellow-100",
      textColor: "text-yellow-700",
    },
    10: {
      type: "holiday",
      label: "Poson Poya Day",
      color: "bg-red-200",
      textColor: "text-red-700",
    },
    20: {
      type: "enddate",
      label: "Deadline",
      projectId: 3,
      color: "bg-yellow-100",
      textColor: "text-yellow-700",
    },
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [markType, setMarkType] = useState("holiday");
  const [holidayLabel, setHolidayLabel] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const openModal = (day) => {
    setSelectedDay(day);
    const existingMark = marks[day];
    if (existingMark) {
      setMarkType(existingMark.type);
      if (existingMark.type === "holiday") {
        setHolidayLabel(existingMark.label);
        setSelectedProjectId(null);
      } else if (existingMark.type === "enddate") {
        setSelectedProjectId(existingMark.projectId);
        setHolidayLabel("");
      }
    } else {
      setMarkType("holiday");
      setHolidayLabel("");
      setSelectedProjectId(null);
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedDay(null);
    setHolidayLabel("");
    setSelectedProjectId(null);
  };

  const handleMarkSubmit = (e) => {
    e.preventDefault();
    if (!selectedDay) return;

    if (markType === "holiday") {
      if (!holidayLabel.trim()) {
        alert("Please enter the holiday name.");
        return;
      }
      setMarks((prev) => ({
        ...prev,
        [selectedDay]: {
          type: "holiday",
          label: holidayLabel.trim(),
          color: "bg-red-200",
          textColor: "text-red-700",
        },
      }));
    } else if (markType === "enddate") {
      if (!selectedProjectId) {
        alert("Please select a project.");
        return;
      }
      setMarks((prev) => ({
        ...prev,
        [selectedDay]: {
          type: "enddate",
          label: "Deadline",
          projectId: selectedProjectId,
          color: "bg-yellow-100",
          textColor: "text-yellow-700",
        },
      }));
    }

    closeModal();
  };

  const getFullDateWithDay = (dayNumber) => {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    const date = new Date(currentYear, currentMonth, dayNumber);
    return isNaN(date.getTime())
      ? "Invalid Date"
      : date.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        });
  };

  const getProjectDeadline = (projectId) => {
    const match = Object.entries(marks).find(
      ([_, m]) => m.type === "enddate" && m.projectId === projectId
    );
    return match ? getFullDateWithDay(Number(match[0])) : null;
  };

  const holidays = Object.entries(marks)
    .filter(([_, m]) => m.type === "holiday")
    .map(([day, m]) => ({
      day: Number(day),
      label: m.label,
      date: getFullDateWithDay(Number(day)),
    }));

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-7xl flex flex-col lg:flex-row gap-8">
        {/* Calendar */}
        <div className="flex-1">
          <h1 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            {/* Back arrow navigates to the dashboard */}
            <FaArrowLeft
              className="cursor-pointer hover:text-blue-600"
              onClick={() => navigate("/")}
            />
            Schedule
          </h1>

          <div className="grid grid-cols-7 gap-2 text-center font-semibold text-gray-700 mb-3">
            {WEEK_DAYS.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {[...Array(DAYS_IN_MONTH)].map((_, index) => {
              const day = index + 1;
              const mark = marks[day];
              return (
                <button
                  key={day}
                  onClick={() => openModal(day)}
                  className={`relative h-24 border rounded-md p-2 text-sm focus:outline-none flex items-center justify-center ${
                    mark ? mark.color : "bg-white hover:bg-gray-100"
                  }`}
                  title={
                    mark
                      ? `${mark.type === "holiday" ? "Holiday: " : "Project End Date: "}${
                          mark.type === "enddate" ? "Deadline" : mark.label
                        }`
                      : "Click to mark holiday or project deadline"
                  }
                >
                  <div className="absolute top-1 right-2 font-semibold">{day}</div>
                  {mark && (
                    <div
                      className={`text-xs font-semibold ${mark.textColor} flex items-center gap-1`}
                    >
                      {mark.type === "holiday" ? <FaInfoCircle /> : <FaFlag />}
                      <span>{mark.type === "enddate" ? "Deadline" : mark.label}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Upcoming Events + Holidays */}
        <div className="w-full lg:w-96 flex flex-col gap-6">
          {/* Upcoming Events */}
          <div className="bg-gray-50 p-4 rounded-md shadow-inner flex flex-col gap-6">
            <h2 className="text-xl font-semibold border-b pb-2">Upcoming Events</h2>
            <div className="flex flex-col gap-3 max-h-96 overflow-y-auto">
              {projects.map((proj) => {
                const deadline = getProjectDeadline(proj.id);
                return (
                  <div
                    key={proj.id}
                    className={`p-3 bg-yellow-100 rounded shadow flex justify-between items-start ${
                      deadline ? "border-2 border-yellow-400" : "border border-gray-200"
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{proj.name}</p>
                      {deadline && (
                        <p className="text-sm text-yellow-700">
                          Deadline: {deadline}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Holidays */}
          <div className="bg-gray-50 p-4 rounded-md shadow-inner flex flex-col gap-4">
            <h2 className="text-xl font-semibold border-b pb-2">Holidays</h2>
            <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
              {holidays.length === 0 && (
                <p className="text-gray-600">No holidays marked.</p>
              )}
              {holidays.map(({ day, label, date }) => (
                <div
                  key={day}
                  className="p-2 bg-red-200 rounded text-black shadow-sm border-2 border-red-800"
                >
                  <p className="font-semibold">{label}</p>
                  <p className="text-sm">{date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal */}
        {modalOpen && selectedDay && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative">
              <button
                className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <FaTimes size={20} />
              </button>

              <h2 className="text-xl font-semibold mb-4">
                Mark Date: {selectedDay} ({getFullDateWithDay(selectedDay)})
              </h2>

              <form onSubmit={handleMarkSubmit} className="flex flex-col gap-4">
                <div className="flex gap-4">
                  <button
                    type="button"
                    className={`flex-1 py-2 rounded font-semibold border ${
                      markType === "holiday"
                        ? "bg-blue-950 text-white border-blue-600 cursor-pointer"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 cursor-pointer"
                    }`}
                    onClick={() => setMarkType("holiday")}
                  >
                    Holiday
                  </button>
                  <button
                    type="button"
                    className={`flex-1 py-2 rounded font-semibold border ${
                      markType === "enddate"
                        ? "bg-blue-950 text-white border-blue-600 cursor-pointer"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 cursor-pointer"
                    }`}
                    onClick={() => setMarkType("enddate")}
                  >
                    Project End Date
                  </button>
                </div>

                {markType === "holiday" ? (
                  <input
                    type="text"
                    placeholder="Holiday name"
                    value={holidayLabel}
                    onChange={(e) => setHolidayLabel(e.target.value)}
                    className="p-2 border rounded"
                    required
                  />
                ) : (
                  <select
                    value={selectedProjectId ?? ""}
                    onChange={(e) => setSelectedProjectId(Number(e.target.value))}
                    className="p-2 border rounded"
                    required
                  >
                    <option value="" disabled>
                      Select Project
                    </option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                )}

                <div className="flex justify-end gap-4 mt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 border rounded hover:bg-gray-600 bg-gray-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="text-white px-4 py-2 rounded bg-blue-500 hover:bg-blue-950 cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarSchedule;