import { useState } from "react";

export default function LectureSchedule() {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const scheduleData = {
    Monday: [
      {
        subject: "React Development",
        time: "10:00 AM - 11:30 AM",
        instructor: "Mr. Sharma",
        status: "Upcoming",
      },
      {
        subject: "Data Structures",
        time: "12:00 PM - 1:00 PM",
        instructor: "Ms. Kapoor",
        status: "Ongoing",
      },
    ],
    Tuesday: [
      {
        subject: "Node.js Backend",
        time: "9:00 AM - 10:30 AM",
        instructor: "Mr. Verma",
        status: "Upcoming",
      },
    ],
    Wednesday: [
      {
        subject: "Database (MongoDB)",
        time: "11:00 AM - 12:30 PM",
        instructor: "Ms. Singh",
        status: "Completed",
      },
    ],
  };

  const days = Object.keys(scheduleData);

  const getStatusColor = (status) => {
    switch (status) {
      case "Upcoming":
        return "bg-blue-100 text-blue-600";
      case "Ongoing":
        return "bg-green-100 text-green-600";
      case "Completed":
        return "bg-gray-200 text-gray-600";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        📅 Lecture Schedule
      </h1>

      {/* Day Tabs */}
      <div className="flex gap-3 mb-6 flex-wrap">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition
              ${
                selectedDay === day
                  ? "bg-[#24324F] text-white"
                  : "bg-white shadow hover:bg-gray-200"
              }
            `}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Schedule Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {scheduleData[selectedDay].map((lecture, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-semibold text-gray-800">
                {lecture.subject}
              </h2>
              <span
                className={`text-xs px-3 py-1 rounded-full ${getStatusColor(
                  lecture.status
                )}`}
              >
                {lecture.status}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-2">
              🕒 {lecture.time}
            </p>
            <p className="text-sm text-gray-600">
              👨‍🏫 {lecture.instructor}
            </p>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {scheduleData[selectedDay].length === 0 && (
        <div className="text-center text-gray-500 mt-10">
          No lectures scheduled for this day.
        </div>
      )}
    </div>
  );
}
