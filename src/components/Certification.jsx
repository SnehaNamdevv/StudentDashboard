import { useState } from "react";

export default function Certification() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certificates = [
    {
      id: 1,
      title: "React Mastery",
      instructor: "Mr. Sharma",
      date: "12 Jan 2026",
      status: "Completed",
      description:
        "Successfully completed advanced React course with projects and assessments.",
    },
    {
      id: 2,
      title: "Node.js Backend",
      instructor: "Ms. Kapoor",
      date: "In Progress",
      status: "In Progress",
      description:
        "Currently enrolled in backend development with Express & MongoDB.",
    },
    {
      id: 3,
      title: "Database Management",
      instructor: "Mr. Verma",
      date: "05 Dec 2025",
      status: "Completed",
      description:
        "Completed MongoDB & database design fundamentals.",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-600";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        🏆 My Certifications
      </h1>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-semibold text-gray-800">
                {cert.title}
              </h2>

              <span
                className={`text-xs px-3 py-1 rounded-full ${getStatusColor(
                  cert.status
                )}`}
              >
                {cert.status}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-2">
              👨‍🏫 {cert.instructor}
            </p>

            <p className="text-sm text-gray-600 mb-4">
              📅 {cert.date}
            </p>

            {cert.status === "Completed" && (
              <button
                onClick={() => setSelectedCertificate(cert)}
                className="w-full bg-[#24324F] text-white py-2 rounded-lg hover:bg-slate-700 transition"
              >
                View Certificate
              </button>
            )}

            {cert.status === "In Progress" && (
              <button
                disabled
                className="w-full bg-gray-300 text-gray-600 py-2 rounded-lg cursor-not-allowed"
              >
                Not Available Yet
              </button>
            )}
          </div>
        ))}
      </div>

      {/* CERTIFICATE MODAL */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-3xl rounded-2xl p-8 relative shadow-2xl">

            <button
              onClick={() => setSelectedCertificate(null)}
              className="absolute top-4 right-4 text-red-500 text-lg"
            >
              ✖
            </button>

            {/* Certificate Design */}
            <div className="border-4 border-[#24324F] p-8 rounded-xl text-center">
              <h2 className="text-3xl font-bold text-[#24324F] mb-4">
                Certificate of Completion
              </h2>

              <p className="text-gray-700 mb-2">
                This is to certify that
              </p>

              <h3 className="text-2xl font-semibold mb-4">
                Student Name
              </h3>

              <p className="text-gray-700 mb-2">
                has successfully completed the course
              </p>

              <h3 className="text-xl font-semibold mb-4">
                {selectedCertificate.title}
              </h3>

              <p className="text-gray-600 mb-6">
                Date: {selectedCertificate.date}
              </p>

              <div className="flex justify-between mt-8 text-sm text-gray-700">
                <span>Instructor: {selectedCertificate.instructor}</span>
                <span>Authorized Signature</span>
              </div>
            </div>

            <button
              onClick={() => alert("Download feature coming soon")}
              className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              ⬇ Download Certificate
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
