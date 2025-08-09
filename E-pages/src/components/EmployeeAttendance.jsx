import React, { useState, useEffect, useRef } from "react";
import { MdAccessTime } from "react-icons/md";

const periods = [
  { key: "daily", label: "Today" },
  { key: "weekly", label: "This Week" },
  { key: "monthly", label: "This Month" },
];

const LOCAL_STORAGE_KEY = "employeeAttendance";

const EmployeeAttendance = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentTime, setCurrentTime] = useState(null);
  const [clockedIn, setClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState(null);
  const [clockOutTime, setClockOutTime] = useState(null);
  const [periodIndex, setPeriodIndex] = useState(0);
  const [records, setRecords] = useState([]);

  const timerRef = useRef(null);

  const todayDay = currentDate.getDay(); // 0=Sun, 6=Sat
  const isWeekend = todayDay === 6 || todayDay === 0;

  useEffect(() => {
    const storedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        if (parsed.records) {
          setRecords(
            parsed.records.map((rec) => ({
              ...rec,
              clockIn: rec.clockIn ? new Date(rec.clockIn) : null,
              clockOut: rec.clockOut ? new Date(rec.clockOut) : null,
            }))
          );
        }
        if (parsed.clockedIn && parsed.clockInTime) {
          setClockedIn(true);
          setClockInTime(new Date(parsed.clockInTime));
          setClockOutTime(null);
          setCurrentTime(new Date());
        } else {
          setClockedIn(false);
          setClockInTime(parsed.clockInTime ? new Date(parsed.clockInTime) : null);
          setClockOutTime(parsed.clockOutTime ? new Date(parsed.clockOutTime) : null);
          setCurrentTime(parsed.clockOutTime ? new Date(parsed.clockOutTime) : new Date());
        }
      } catch (e) {
        console.error("Failed to parse attendance data", e);
      }
    } else {
      setCurrentTime(new Date());
    }
  }, []);

  useEffect(() => {
    const dataToStore = {
      clockedIn,
      clockInTime: clockInTime ? clockInTime.toISOString() : null,
      clockOutTime: clockOutTime ? clockOutTime.toISOString() : null,
      records: records.map((rec) => ({
        ...rec,
        clockIn: rec.clockIn ? rec.clockIn.toISOString() : null,
        clockOut: rec.clockOut ? rec.clockOut.toISOString() : null,
      })),
    };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToStore));
  }, [clockedIn, clockInTime, clockOutTime, records]);

  useEffect(() => {
    if (clockedIn) {
      timerRef.current = setInterval(() => setCurrentTime(new Date()), 1000);
    } else {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => clearInterval(timerRef.current);
  }, [clockedIn]);

  useEffect(() => {
    const updateDateAtMidnight = () => {
      const now = new Date();
      const msUntilMidnight =
        new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime();

      const timeout = setTimeout(() => {
        setCurrentDate(new Date());
        updateDateAtMidnight(); // schedule next
      }, msUntilMidnight);

      return () => clearTimeout(timeout);
    };

    return updateDateAtMidnight();
  }, []);

  const formattedDate = currentDate.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const dayOfWeek = currentDate.toLocaleDateString(undefined, { weekday: "long" });
  const formattedTime = currentTime ? currentTime.toLocaleTimeString() : "--:--:--";

  const calculateTotalHours = (start, end) => {
    if (!start || !end) return "0h 00m";
    const diffMs = end - start;
    if (diffMs < 0) return "0h 00m";
    const diffMins = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMins / 60);
    const minutes = diffMins % 60;
    return `${hours}h ${minutes.toString().padStart(2, "0")}m`;
  };

  const canClockInBasedOnTime = () => {
    const now = new Date();
    const hour = now.getHours();
    const minutes = now.getMinutes();
    if (hour < 6) return false;
    if (hour > 17 || (hour === 17 && minutes > 30)) return false;
    return true;
  };

  const handleClockToggle = () => {
    const now = new Date();
    const todayDateStr = now.toLocaleDateString();

    const existingIndex = records.findIndex((rec) => rec.date === todayDateStr);

    if (!clockedIn) {
      // Already clocked in and out today
      if (
        existingIndex !== -1 &&
        records[existingIndex].clockIn &&
        records[existingIndex].clockOut
      ) {
        alert("You have already clocked in and out today.");
        return;
      }

      setClockInTime(now);
      setClockOutTime(null);
      setCurrentTime(now);
      setClockedIn(true);
    } else {
      // Clocking out
      setClockOutTime(now);
      setCurrentTime(now);
      setClockedIn(false);

      const newRecord = {
        date: todayDateStr,
        clockIn: clockInTime,
        clockOut: now,
        status: "Present",
        totalHours: calculateTotalHours(clockInTime, now),
      };

      setClockInTime(null);

      setRecords((prev) => {
        if (existingIndex !== -1) {
          const updated = [...prev];
          updated[existingIndex] = newRecord;
          return updated;
        } else {
          return [...prev, newRecord];
        }
      });
    }
  };

  const cyclePeriod = (direction) => {
    setPeriodIndex((prevIndex) => {
      let nextIndex = prevIndex + direction;
      if (nextIndex < 0) nextIndex = periods.length - 1;
      else if (nextIndex >= periods.length) nextIndex = 0;
      return nextIndex;
    });
  };

  const setPeriod = (index) => setPeriodIndex(index);
  const currentPeriodKey = periods[periodIndex].key;

  let filteredRecords = [];
  if (currentPeriodKey === "daily") {
    filteredRecords = [
      {
        date: formattedDate,
        clockIn: clockInTime,
        clockOut: clockOutTime,
        status: clockOutTime ? "Present" : clockedIn ? "Working" : "Absent",
        totalHours: clockedIn
          ? calculateTotalHours(clockInTime, new Date())
          : calculateTotalHours(clockInTime, clockOutTime),
      },
    ];
  } else if (currentPeriodKey === "weekly" || currentPeriodKey === "monthly") {
    filteredRecords = records;
  }

  const buttonDisabled = isWeekend || !canClockInBasedOnTime();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4">
      <h2 className="text-black font-serif text-2xl font-extrabold mb-6 text-left">Attendance</h2>

      <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
        <div className="text-center sm:text-left">
          <h3 className="text-xl font-bold mb-1">Today Attendance</h3>
          <p className="text-gray-500">{formattedDate} &nbsp;&mdash;&nbsp; {dayOfWeek}</p>
        </div>

        <div className="text-2xl font-mono font-semibold text-center">
          {formattedTime}
          <div className="text-sm font-normal">Current Time</div>
        </div>

        <div className="flex flex-col items-center sm:items-end">
          <button
            type="button"
            onClick={handleClockToggle}
            disabled={buttonDisabled}
            className={`flex items-center justify-center gap-2 px-4 py-2 w-full sm:w-auto rounded-md transition
              ${clockedIn ? "bg-red-600 hover:bg-red-700 text-white" : "bg-green-500 hover:bg-green-600 text-white"}
              ${buttonDisabled ? "opacity-50 cursor-not-allowed" : ""}
            `}
          >
            <MdAccessTime size={24} />
            {clockedIn ? "Clock Out" : "Clock In"}
          </button>
          {buttonDisabled && (
            <p className="text-sm text-red-500 mt-2 text-center sm:text-right">
              {isWeekend
                ? "Clock In is disabled on weekends."
                : "Clock In allowed only between 6:00 AM and 5:30 PM."}
            </p>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 relative">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h3 className="text-xl font-bold">My Attendance History</h3>
          <div className="flex gap-2 flex-wrap">
            {periods.map((period, i) => (
              <button
                key={period.key}
                type="button"
                onClick={() => setPeriod(i)}
                className={`px-3 py-1 text-sm border transition rounded-full hover:bg-blue-100 ${
                  i === periodIndex ? "bg-blue-500 text-white" : "text-gray-700"
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-500 font-mono font-semibold mb-6 select-none">
          <button
            onClick={() => cyclePeriod(-1)}
            className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-gray-400 hover:bg-gray-200 transition"
            aria-label="Previous Period"
          >
            &lt;
          </button>
          <span>{periods[periodIndex].label}</span>
          <button
            onClick={() => cyclePeriod(1)}
            className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-gray-400 hover:bg-gray-200 transition"
            aria-label="Next Period"
          >
            &gt;
          </button>
        </div>

        <div className="hidden sm:grid grid-cols-5 gap-4 text-sm font-semibold border-b border-gray-300 pb-2 bg-gray-200">
          <div className="px-3 py-1 w-full">Date</div>
          <div className="px-1 py-1 w-full">Clock In</div>
          <div className="px-1 py-1 w-full">Clock Out</div>
          <div className="px-1 py-1 w-full">Status</div>
          <div className="px-1 py-1 w-full">Total Hours</div>
        </div>

        {filteredRecords.length === 0 &&
        (currentPeriodKey === "weekly" || currentPeriodKey === "monthly") ? (
          <div className="py-10 text-center text-gray-500 italic">
            No attendance records found for this period
          </div>
        ) : (
          filteredRecords.map((record, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-sm text-gray-700 pt-2 border-b sm:border-none"
            >
              <div className="sm:px-3 py-1">
                <span className="font-semibold sm:hidden">Date: </span>
                {record.date}
              </div>
              <div className="sm:px-1 py-1">
                <span className="font-semibold sm:hidden">Clock In: </span>
                {record.clockIn ? new Date(record.clockIn).toLocaleTimeString() : "--:--:--"}
              </div>
              <div className="sm:px-1 py-1">
                <span className="font-semibold sm:hidden">Clock Out: </span>
                {record.clockOut ? new Date(record.clockOut).toLocaleTimeString() : "--:--:--"}
              </div>
              <div className="sm:px-1 py-1">
                <span className="font-semibold sm:hidden">Status: </span>
                {record.status}
              </div>
              <div className="sm:px-1 py-1">
                <span className="font-semibold sm:hidden">Total Hours: </span>
                {record.totalHours}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EmployeeAttendance;
