import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "./redux/sidebarSlice";

import Fees from "./components/Fees";
import More from "./components/More";
import Sidebar from "./components/Sidebar";
import StatusOverview from "./components/StatusOverview";
import StudentCenterCard from "./components/StudentCenterCard";
import Topbar from "./components/Topbar";
import HelpSection from "./components/HelpSection";
import LectureSchedule from "./components/LectureSchedule";
import StudentSettingsModal from "./components/StudentSettingsModal";
import Profile from "./components/Profile";
import Courses from "./components/Courses";
import Certification from "./components/Certification";

const Messages = () => (
  <div className="p-4 bg-white shadow rounded-xl">
    Messages Section
  </div>
);

const Notifications = () => (
  <div className="p-4 bg-white shadow rounded-xl">
    Notifications Section
  </div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState("dashboard");

  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.sidebar.isOpen);

  const renderSection = () => {
    switch (activeSection) {
      case "messages":
        return <Messages />;

      case "notifications":
        return <Notifications />;

      case "schedule":
        return <LectureSchedule />;

      case "help":
        return <HelpSection />;

      case "fees":
        return <Fees />;

      case "more":
        return <More />;

      case "status":
        return <StatusOverview />;

      case "certificates":
        return <Certification />;   

      case "settings":
        return <StudentSettingsModal />;

      case "profile":
        return <Profile />;

      case "courses":
        return <Courses />;

      default:
        return (
          <>
            <StudentCenterCard setActiveSection={setActiveSection} />
            <StatusOverview />
          </>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Right Section */}
      <div
        onClick={() => {
          if (window.innerWidth < 768 && isOpen) {
            dispatch(toggleSidebar());
          }
        }}
        className={`
          flex-1 flex flex-col transition-all duration-300
          ${isOpen ? "md:ml-64" : "md:ml-20"}
        `}
      >
        {/* Fixed Topbar */}
        <Topbar />

        {/* Scrollable Content */}
        <div className="pt-14 p-4 space-y-4 overflow-y-auto h-screen">
          {renderSection()}
        </div>
      </div>
    </div>
  );
}
