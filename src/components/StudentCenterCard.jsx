export default function StudentCenterCard({ setActiveSection }) {
  return (
    <div className="w-full flex justify-center px-3 pt-16 lg:pt-0">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-md px-4 py-8 flex items-center justify-between gap-3">

        {/* LEFT */}
        <div className="flex items-center gap-3">
          <img
            src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA5L3Jhd3BpeGVsX29mZmljZV8zMV9waG90b19vZl95b3VuZ19naXJsX3dpdGhfc3R1ZGVudF9zbWFsbF9iYWdfYV85ZTdhZDUyOS02Zjk1LTQyMTUtOThkNi0yYTllMzRkZTAyZDkucG5n.png"
            alt="student"
            className="w-14 h-14 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold">Sneha Namdev</h2>
            <p className="text-sm text-gray-500">ID: STU12345</p>
            <p className="text-sm text-gray-600">
              B.Tech Computer Science
            </p>
          </div>
        </div>

        {/* RIGHT BUTTON */}
        <button
          onClick={() => setActiveSection("profile")}
          className="bg-blue-600 text-white px-4 py-2  rounded-full text-sm hover:bg-blue-700"
        >
          View Profile
        </button>

      </div>
    </div>
  );
}
