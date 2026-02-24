import { useDispatch } from "react-redux";
import { toggleSidebar } from "../redux/sidebarSlice";
import { Bell, Menu } from "lucide-react";

export default function Topbar() {
  const dispatch = useDispatch();

  return (
    <div
      className="
        fixed top-0 left-0
        w-full h-12
        bg-white
        flex items-center justify-between
        px-4 sm:px-6
        z-50
        shadow-sm
        border-b border-gray-200
      "
    >
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-lg hover:bg-gray-100 active:scale-95 sm:w-20"
        >
          <Menu size={20} />
        </button>

        <h1 className="text-lg font-semibold text-gray-800">
          Student Dashboard
        </h1>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <div className="relative">
          <Bell size={18} className="text-gray-700" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full px-1">
            1
          </span>
        </div>

        <img
          src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA5L3Jhd3BpeGVsX29mZmljZV8zMV9waG90b19vZl95b3VuZ19naXJsX3dpdGhfc3R1ZGVudF9zbWFsbF9iYWdfYV85ZTdhZDUyOS02Zjk1LTQyMTUtOThkNi0yYTllMzRkZTAyZDkucG5n.png"
          className="w-9 h-9 rounded-full object-cover ring-1 ring-gray-300"
          alt="profile"
        />
      </div>
    </div>
  );
}
