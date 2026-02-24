import { useSelector } from "react-redux";

const QuickCards = () => {
  const { feesDue, attendance } = useSelector((state) => state.student);

  return (
    /* OUTER CENTER WRAPPER */
    <div className="w-full flex justify-center px-3 pt-0 sm:pt-12 lg:pt-0">
      
      {/* WHITE CONTAINER */}
      <div
        className="
          w-[98%] 
          mt-4
          p-4
          bg-white
          rounded-2xl
          shadow-lg
        "
      >
        {/* GRID */}
        <div
          className="
            grid
            grid-cols-2        /* 📱 small: 2 + 1 */
            md:grid-cols-3     /* 💻 tablet & large: 3 in one row */
            gap-4
          "
        >
          {/* 💰 Fees Card */}
          <div
            className="
              rounded-xl
              p-4
              text-center
              bg-gradient-to-br from-rose-100 to-rose-200
              shadow-md
            "
          >
            <div className="text-2xl">💰</div>
            <p className="text-sm font-semibold text-rose-700">
              Fees Due
            </p>
            <p className="text-lg font-bold text-rose-900">
              ₹{feesDue}
            </p>
          </div>

          {/* ✅ Attendance Card */}
          <div
            className="
              rounded-xl
              p-4
              text-center
              bg-gradient-to-br from-green-100 to-green-200
              shadow-md
            "
          >
            <div className="text-2xl">✅</div>
            <p className="text-sm font-semibold text-green-700">
              Attendance
            </p>
            <p className="text-lg font-bold text-green-900">
              {attendance}%
            </p>
          </div>

          {/* 📚 Lecture Card */}
          <div
            className="
              rounded-xl
              p-4
              text-center
              bg-gradient-to-br from-blue-100 to-blue-200
              shadow-md
              col-span-2 md:col-span-1   /* 📱 small: full row */
            "
          >
            <div className="text-2xl">📚</div>
            <p className="text-sm font-semibold text-blue-700">
              Lecture Schedule
            </p>
            <p className="text-lg font-bold text-blue-900">
              Upcoming
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickCards;
