import React, { useState } from "react";
import {
  BsCheck2Circle,
  BsXCircle,
  BsClockHistory,
  BsArrowLeft,
  BsArrowRight,
} from "react-icons/bs";

export default function Attendance() {
  const views = ["Daily", "Weekly", "Monthly"];
  const [view, setView] = useState("Daily");

  const goPrevious = () => {
    const currentIndex = views.indexOf(view);
    const prevIndex = (currentIndex - 1 + views.length) % views.length;
    setView(views[prevIndex]);
  };

  const goNext = () => {
    const currentIndex = views.indexOf(view);
    const nextIndex = (currentIndex + 1) % views.length;
    setView(views[nextIndex]);
  };

  return (
    <main className="p-6 space-y-8 sm:p-4 sm:space-y-6">
      <h2 className="text-2xl sm:text-xl font-semibold">Attendance</h2>

      {/* Attendance Records */}
      <div className="bg-white rounded shadow p-6 sm:p-4">
        <div className="flex justify-between items-center mb-6 sm:mb-4">
          <p className="text-3xl sm:text-2xl font-medium">Attendance Records</p>
          <div className="flex gap-3 text-sm sm:text-xs">
            {views.map((type) => (
              <button
                key={type}
                onClick={() => setView(type)}
                className={`px-4 py-2 rounded ${
                  view === type
                    ? "bg-blue-100 text-blue-700"
                    : "hover:bg-gray-100"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        
        <div className="flex items-center gap-3 mb-4 text-gray-900 text-base sm:text-sm font-medium cursor-pointer">
          <BsArrowLeft
            onClick={goPrevious}
            className="cursor-pointer hover:text-blue-800 text-3xl sm:text-2xl"
          />
          <span className="cursor-pointer hover:text-blue-800">
            {view === "Daily"
              ? "Today"
              : view === "Weekly"
              ? "This Week"
              : "This Month"}
          </span>
          <BsArrowRight
            onClick={goNext}
            className="cursor-pointer hover:text-blue-800 text-3xl sm:text-2xl"
          />
        </div>

        {/* Table */}
        {views.includes(view) && (
          <table className="w-full text-base sm:text-sm text-left">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-3 sm:p-2">Date</th>
                <th className="p-3 sm:p-2">Employee</th>
                <th className="p-3 sm:p-2">Clock In</th>
                <th className="p-3 sm:p-2">Clock Out</th>
                <th className="p-3 sm:p-2">Status</th>
                <th className="p-3 sm:p-2">Total Hours</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No attendance records found for {view.toLowerCase()} view.
                </td>
              </tr>
            </tbody>
          </table>
        )}
      </div>

      {/* Attendance Summary */}
      <div className="bg-white rounded shadow p-6 sm:p-4">
        <h3 className="text-3xl sm:text-2xl font-medium mb-6 sm:mb-4">
          Attendance Summary
        </h3>
        <div className="grid gap-6 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Present */}
          <div className="bg-green-100 text-green-800 rounded p-6 sm:p-4 flex justify-between items-center">
            <div>
              <h4 className="text-xl sm:text-lg font-bold">Present</h4>
              <p className="text-3xl sm:text-2xl font-semibold">15</p>
              <p className="text-sm sm:text-xs">87.5% of total workdays</p>
            </div>
            <BsCheck2Circle size={40} className="sm:w-8 sm:h-8" />
          </div>

          {/* Absent */}
          <div className="bg-red-100 text-red-800 rounded p-6 sm:p-4 flex justify-between items-center">
            <div>
              <h4 className="text-xl sm:text-lg font-bold">Absent</h4>
              <p className="text-3xl sm:text-2xl font-semibold">5</p>
              <p className="text-sm sm:text-xs">8.5% of total workdays</p>
            </div>
            <BsXCircle size={40} className="sm:w-8 sm:h-8" />
          </div>

          {/* Late */}
          <div className="bg-yellow-100 text-yellow-800 rounded p-6 sm:p-4 flex justify-between items-center">
            <div>
              <h4 className="text-xl sm:text-lg font-bold">Late Arrivals</h4>
              <p className="text-3xl sm:text-2xl font-semibold">7</p>
              <p className="text-sm sm:text-xs">17.5% of total workdays</p>
            </div>
            <BsClockHistory size={40} className="sm:w-8 sm:h-8" />
          </div>
        </div>
      </div>
    </main>
  );
}
