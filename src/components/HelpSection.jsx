import { useState } from "react";

export default function HelpSection() {
  const [activeTab, setActiveTab] = useState("send"); // send | status
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [queries, setQueries] = useState([
    {
      id: 1,
      subject: "Email change request",
      date: "09 Feb 2026",
      status: "In Process",
    },
  ]);

  const handleSend = () => {
    if (!subject || !message) {
      alert("Subject aur message dono likho");
      return;
    }

    setQueries([
      {
        id: Date.now(),
        subject,
        date: new Date().toLocaleDateString(),
        status: "Pending",
      },
      ...queries,
    ]);

    setSubject("");
    setMessage("");
    setActiveTab("status"); // After send → auto switch to status tab
  };

  const statusColor = (status) => {
    switch (status) {
      case "Pending":
        return "from-yellow-400 to-orange-400";
      case "Viewed":
        return "from-sky-400 to-blue-500";
      case "In Process":
        return "from-purple-500 to-fuchsia-500";
      case "Approved":
        return "from-emerald-400 to-green-500";
      default:
        return "from-gray-400 to-gray-500";
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">

      {/* ================= TABS ================= */}
      <div className="flex bg-white rounded-2xl shadow-md overflow-hidden mb-8">
        <button
          onClick={() => setActiveTab("send")}
          className={`flex-1 py-3 font-semibold transition-all
            ${activeTab === "send"
              ? "bg-gradient-to-r from-indigo-500 to-pink-500 text-white"
              : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
        >
          ✍️ Send Query
        </button>

        <button
          onClick={() => setActiveTab("status")}
          className={`flex-1 py-3 font-semibold transition-all
            ${activeTab === "status"
              ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white"
              : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
        >
          📊 Check Status
        </button>
      </div>

      {/* ================= SEND QUERY TAB ================= */}
      {activeTab === "send" && (
        <div className="rounded-2xl shadow-xl border border-indigo-200 bg-white p-6">
          <h2 className="text-xl font-bold text-indigo-600">
            Student Help Desk
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Send your issue like an email to admin support
          </p>

          <input
            className="w-full mb-4 p-3 rounded-xl border-2 border-indigo-200 
            focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 outline-none"
            placeholder="📌 Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <textarea
            rows="5"
            className="w-full mb-6 p-3 rounded-xl border-2 border-pink-200
            focus:border-pink-500 focus:ring-2 focus:ring-pink-300 outline-none resize-none"
            placeholder="✍️ Write your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="flex justify-end">
            <button
              onClick={handleSend}
              className="px-8 py-3 rounded-xl font-semibold text-white
              bg-gradient-to-r from-indigo-500 to-pink-500
              hover:scale-105 active:scale-95 transition-all shadow-lg"
            >
              🚀 Send Query
            </button>
          </div>
        </div>
      )}

      {/* ================= STATUS TAB ================= */}
      {activeTab === "status" && (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="px-5 py-4 bg-gradient-to-r from-indigo-500 to-blue-500">
            <h3 className="text-white font-semibold">
              📊 Query Status Tracker
            </h3>
          </div>

          <div className="p-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-gray-600">
                  <th className="pb-3 text-left">Subject</th>
                  <th className="pb-3 text-left">Date</th>
                  <th className="pb-3 text-left">Status</th>
                  <th className="pb-3 text-left">Progress</th>
                </tr>
              </thead>

              <tbody>
                {queries.map((q) => (
                  <tr key={q.id} className="border-b last:border-0">
                    <td className="py-3 font-medium">{q.subject}</td>
                    <td className="py-3 text-gray-500">{q.date}</td>
                    <td className="py-3">
                      <span
                        className={`px-3 py-1 text-xs text-white rounded-full 
                        bg-gradient-to-r ${statusColor(q.status)}`}
                      >
                        {q.status}
                      </span>
                    </td>
                    <td className="py-3 text-gray-600">
                      {q.status === "Pending" && "Waiting for admin"}
                      {q.status === "Viewed" && "Seen by admin"}
                      {q.status === "In Process" && "Working on it"}
                      {q.status === "Approved" && "Resolved"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
