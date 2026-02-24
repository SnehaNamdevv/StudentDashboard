import { useState } from "react";
import { Camera } from "lucide-react";

export default function Profile() {
  const [name, setName] = useState("Eg Sneha Namdev");
  const [email, setEmail] = useState("9634760753@gmail.com");
  const [phone, setPhone] = useState("9634760753");
  const[address,setAddress]=useState("MZN");

  return (
    <div className="w-full flex justify-center px-4 py-6">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT PROFILE CARD */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-140">
          
          {/* Cover */}
          <div className="h-28 bg-gradient-to-r from-gray-800 to-black"></div>

          {/* Profile Image */}
          <div className="flex flex-col items-center -mt-14 pb-6 px-6">
            <div className="w-28 h-28 rounded-full bg-white shadow-lg flex items-center justify-center">
              <img
                src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA5L3Jhd3BpeGVsX29mZmljZV8zMV9waG90b19vZl95b3VuZ19naXJsX3dpdGhfc3R1ZGVudF9zbWFsbF9iYWdfYV85ZTdhZDUyOS02Zjk1LTQyMTUtOThkNi0yYTllMzRkZTAyZDkucG5n.png"
                alt="student"
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>

            <h2 className="mt-4 text-lg font-semibold">{name}</h2>
            <p className="text-gray-500 text-sm">{email}</p>
            <p className="text-gray-600 text-sm mt-1">+91-{phone}</p>

            <div className="w-full mt-4 border-t pt-4 space-y-3 text-gray-600 text-sm">
              <p>🏠 Home</p>
              <p>📚 My Library</p>
              <p>🎥 Live Classes</p>
              <p>📝 Live Test</p>
              <p>🛒 Purchase History</p>
            </div>
          </div>
        </div>

        {/* RIGHT PROFILE FORM */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-6">My Profile</h2>

          {/* Top Section */}
          <div className="flex items-center gap-6 mb-8">
            <div className="relative">
              <img
                src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA5L3Jhd3BpeGVsX29mZmljZV8zMV9waG90b19vZl95b3VuZ19naXJsX3dpdGhfc3R1ZGVudF9zbWFsbF9iYWdfYV85ZTdhZDUyOS02Zjk1LTQyMTUtOThkNi0yYTllMzRkZTAyZDkucG5n.png"
                alt="student"
                className="w-24 h-24 rounded-full object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-black text-white p-1 rounded-full cursor-pointer">
                <Camera size={16} />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-medium">{name}</h3>
              <p className="text-gray-500">{email}</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-2">
            <div>
              <label className="block text-gray-600 mb-1">Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Email:</label>
              <input
                type="email"
                value={email}
                disabled
                className="w-full bg-gray-100 border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Phone:</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
             <div>
              <label className="block text-gray-600 mb-2">Address:</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Save Changes
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
