import { useState, useEffect } from "react";

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showVideo, setShowVideo] = useState(false);

  const courses = [
    {
      id: 1,
      title: "React Mastery",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
      description: "Complete React with Hooks, Redux & Projects",
      video: "",
      notes: "These are protected React course notes..."
    },
    {
      id: 2,
      title: "Node.js Backend",
      image:
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479",
      description: "Build Real APIs with Express & MongoDB",
      video: "",
      notes: "These are protected Node.js backend notes..."
    },
    {
      id: 3,
      title: "MongoDB Advanced",
      image:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
      description: "Master MongoDB Database & Aggregations",
      video: "",
      notes: "MongoDB protected notes..."
    },
    {
      id: 4,
      title: "JavaScript Pro",
      image:
        "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
      description: "Modern JavaScript ES6+ Complete Guide",
      video: "",
      notes: "JavaScript protected notes..."
    },
    {
      id: 1,
      title: "React Mastery",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
      description: "Complete React with Hooks, Redux & Projects",
      video: "",
      notes: "These are protected React course notes..."
    },
    {
      id: 2,
      title: "Node.js Backend",
      image:
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479",
      description: "Build Real APIs with Express & MongoDB",
      video: "",
      notes: "These are protected Node.js backend notes..."
    },
    {
      id: 3,
      title: "MongoDB Advanced",
      image:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
      description: "Master MongoDB Database & Aggregations",
      video: "",
      notes: "MongoDB protected notes..."
    },
    {
      id: 4,
      title: "JavaScript Pro",
      image:
        "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
      description: "Modern JavaScript ES6+ Complete Guide",
      video: "",
      notes: "JavaScript protected notes..."
    }
  ];

  // Disable Right Click
  useEffect(() => {
    const disableRightClick = (e) => e.preventDefault();
    document.addEventListener("contextmenu", disableRightClick);
    return () => {
      document.removeEventListener("contextmenu", disableRightClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6 select-none">
      <h1 className="text-3xl font-bold mb-6">🎓 My Courses</h1>

      {/* COURSES GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            onClick={() => {
              setSelectedCourse(course);
              setShowVideo(false);
            }}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden"
          >
            <img
              src={course.image}
              alt={course.title}
              className="h-40 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">
                {course.title}
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                {course.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* COURSE DETAIL MODAL */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-4xl rounded-xl p-6 relative">

            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-4 right-4 text-red-500 text-lg"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold mb-4">
              {selectedCourse.title}
            </h2>

            {/* WATCH VIDEO BUTTON */}
            {!showVideo && (
              <button
                onClick={() => setShowVideo(true)}
                className="mb-6 px-6 py-3 bg-[#24324F] text-white rounded-lg hover:bg-slate-700 transition"
              >
                ▶ Watch Video
              </button>
            )}

            {/* VIDEO */}
            {showVideo && (
              <div className="mb-6">
                <video
                  src={selectedCourse.video}
                  controls
                  controlsList="nodownload"
                  disablePictureInPicture
                  className="w-full rounded-lg"
                />
              </div>
            )}

            {/* NOTES */}
            <div className="bg-gray-100 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">📄 Notes</h3>
              <p className="text-sm text-gray-700">
                {selectedCourse.notes}
              </p>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
