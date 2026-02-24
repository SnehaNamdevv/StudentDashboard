import { useState } from "react";
import Sidebar from "./Sidebar";
import HelpSection from "./HelpSection";
import DashboardHome from "./DashboardHome";

export default function StudentDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar setActiveSection={setActiveSection} />

      <div className="flex-1 p-6 overflow-y-auto">
        {activeSection === "dashboard" && <DashboardHome />}
        {activeSection === "help" && <HelpSection />}

        {/* Optional placeholders */}
        {activeSection === "messages" && <Placeholder title="Messages" />}
        {activeSection === "notifications" && <Placeholder title="Notifications" />}
        {activeSection === "schedule" && <Placeholder title="Lecture Schedule" />}
        {activeSection === "certificates" && <Placeholder title="My Certificates" />}
      </div>
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="bg-white p-6 rounded-xl">
      <h2 className="text-xl font-semibold">{title}</h2>
    </div>
  );
}
