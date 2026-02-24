import { useSelector, useDispatch } from "react-redux";
import { toggleSidebar } from "../redux/sidebarSlice";

export default function Sidebar({ setActiveSection, activeSection }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const isOpen = useSelector((state) => state.sidebar.isOpen);

  const handleClick = (key) => {
    setActiveSection(key);
    if (window.innerWidth < 768) {
      dispatch(toggleSidebar());
    }
  };

  return (
    <div
      className={`
        fixed top-0 left-0 h-full z-50
        bg-gradient-to-b from-slate-800 to-slate-900
        text-white flex flex-col
        ${isOpen ? "w-56" : "w-0"}
        overflow-hidden
        transition-x-full duration-200
      `}
    >
      {/* Profile */}
      <div className="flex flex-col items-center py-12 lg:py-18 border-b border-white/10">
        <img
          src={user.avatar}
          alt="profile"
          className="w-16 h-16 rounded-full border-2 border-white/30 object-cover"
        />
        {isOpen && (
          <div className="text-center mt-3">
            <h2 className="text-sm font-semibold">{user.name}</h2>
            <p className="text-xs text-gray-300">ID: {user.id}</p>
            <p className="text-xs text-gray-400">{user.course}</p>
          </div>
        )}
      </div>

      {/* Menu */}
      <div className="flex-1 px-3 transition-none">

        {/* Dashboard */}
        <div
          onClick={() => handleClick("dashboard")}
          className={`flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer
          ${activeSection === "dashboard" ? "bg-white/20" : ""}`}
        >
          <div className="flex items-center gap-3 text-lg">
            <span>🏠</span>
            <span className="text-sm">Dashboard</span>
          </div>
        </div>

        {/* Courses */}
        
        <div
          onClick={() => handleClick("courses")}
          className={`flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer
          ${activeSection === "courses" ? "bg-white/20" : ""}`}
        >
          <div className="flex items-center gap-3 text-lg">
            <span>📚</span>
           <span className="text-sm">Courses</span>
          </div>
        </div>

        {/* Messages */}
        <div
          onClick={() => handleClick("messages")}
          className={`flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer
          ${activeSection === "messages" ? "bg-white/20" : ""}`}
        >
          <div className="flex items-center gap-3 text-lg">
            <span>💬</span>
            <span className="text-sm">Messages</span>
          </div>

          
        </div>

        {/* Notifications */}
        <div
          onClick={() => handleClick("notifications")}
          className={`flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer
          ${activeSection === "notifications" ? "bg-white/20" : ""}`}
        >
          <div className="flex items-center gap-3 text-lg">
            <span>🔔</span>
          <span className="text-sm">notification</span>
          </div>

        </div>

        {/* Lecture Schedule */}
        <div
          onClick={() => handleClick("schedule")}
          className={`flex items-center px-3 py-2 rounded-xl cursor-pointer
          ${activeSection === "schedule" ? "bg-white/20" : ""}`}
        >
          <div className="flex items-center gap-3 text-lg">
            <span>📃</span>
          <span className="text-sm">Lecture Schedule</span>
        </div>
</div>
        {/* Certificates */}
        <div
          onClick={() => handleClick("certificates")}
          className={`flex items-center px-3 py-2 rounded-xl cursor-pointer
          ${activeSection === "certificates" ? "bg-white/20" : ""}`}
        >
          
        </div>

        {/* Help */}
        <div
          onClick={() => handleClick("help")}
          className={`flex items-center px-3 py-2 rounded-xl cursor-pointer
          ${activeSection === "help" ? "bg-white/20" : ""}`}
        >
          <span className="text-lg">❓</span>
          {isOpen && <span className="ml-3 text-sm">Help</span>}
        </div>

        {/* Settings */}
        <div
          onClick={() => handleClick("settings")}
          className={`flex items-center px-3 py-2 rounded-xl cursor-pointer
          ${activeSection === "settings" ? "bg-white/20" : ""}`}
        >
          <span className="text-lg">⚙️</span>
          {isOpen && <span className="ml-3 text-sm">Settings</span>}
        </div>

      </div>

      {/* Logout */}
      <div className="border-t border-white/10 px-3 py-3">
        <button className="w-full bg-red-600 py-2 rounded-xl text-sm font-semibold">
          Logout
        </button>
      </div>
    </div>
  );
}
