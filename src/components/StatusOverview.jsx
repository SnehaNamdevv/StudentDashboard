import { useSelector } from "react-redux";
import { CheckCircle, FileText, DollarSign } from "lucide-react";

export default function StatusOverview() {
  const { coursesCompleted, totalCourses, notes, feesDue, attendance } =
    useSelector((state) => state.status);

  return (
    <div className="flex justify-center px-1 mt-1">
      {/* MAIN CONTAINER */}
      <div className="w-full max-w-8xl bg-white rounded-2xl p-2 sm:p-6 shadow-md">
        <h2 className="text-base sm:text-lg font-semibold text-gray-700 mb-4">
          Status Overview
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {/* Courses */}
          <div className="bg-blue-50 rounded-xl p-3">
            <p className="text-xs text-blue-600 font-medium">
              Courses Progress
            </p>
            <h3 className="text-xl font-bold text-blue-800 mt-1">
              {coursesCompleted}/{totalCourses}
            </h3>

            <div className="w-full bg-blue-200 h-1.5 rounded-full mt-2">
              <div
                className="bg-blue-600 h-1.5 rounded-full"
                style={{
                  width: `${(coursesCompleted / totalCourses) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Notes */}
          <div className="bg-yellow-50 rounded-xl p-3 flex justify-between items-center">
            <div>
              <p className="text-xs text-yellow-700 font-medium">Notes</p>
              <h3 className="text-xl font-bold text-yellow-800 mt-1">
                {notes}
              </h3>
            </div>
            <FileText size={26} className="text-yellow-500" />
          </div>

          {/* Fees */}
          <div className="bg-orange-50 rounded-xl p-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-orange-700 font-medium">
                  Fees Due
                </p>
                <h3 className="text-xl font-bold text-orange-800 mt-1">
                  ${feesDue}
                </h3>
              </div>
              <DollarSign size={26} className="text-orange-500" />
            </div>

            <div className="w-full bg-orange-200 h-1.5 rounded-full mt-2">
              <div className="bg-orange-500 h-1.5 rounded-full w-[70%]" />
            </div>
          </div>

          {/* Attendance */}
          <div className="bg-green-50 rounded-xl p-3 flex justify-between items-center">
            <div>
              <p className="text-xs text-green-700 font-medium">
                Attendance
              </p>
              <h3 className="text-xl font-bold text-green-800 mt-1">
                {attendance}%
              </h3>
            </div>
            <CheckCircle size={28} className="text-green-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
