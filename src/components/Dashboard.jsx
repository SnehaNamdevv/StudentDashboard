import { useSelector } from "react-redux";
import { BookOpenIcon, DocumentTextIcon, CurrencyDollarIcon, CheckCircleIcon } from "@heroicons/react/24/solid";
import DashboardCard from "./DashboardCards";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import StudentCenterCard from "./StudentCenterCard";
import ExtraOptions from "./More";

export default function Dashboard() {
  const { coursesCompleted, totalCourses, notes, feesDue, attendance } = useSelector(
    (state) => state.status
  );

  return (
    <div className="flex bg-slate-100 min-h-screen">

      <div className="flex-1">
        <Topbar />
        <StudentCenterCard />

        {/* 🔹 Responsive grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-4 mt-6">
          <DashboardCard
            title="Courses Progress"
            value={`${coursesCompleted}/${totalCourses}`}
            icon={<BookOpenIcon className="h-6 text-blue-600" />}
            bg="bg-blue-100"
            progress={`${Math.round((coursesCompleted / totalCourses) * 100)}%`}
          />

          <DashboardCard
            title="Notes"
            value={notes}
            icon={<DocumentTextIcon className="h-6 text-yellow-600" />}
            bg="bg-yellow-100"
          />

          <DashboardCard
            title="Fees Due"
            value={`₹${feesDue}`}
            icon={<CurrencyDollarIcon className="h-6 text-orange-600" />}
            bg="bg-orange-100"
            sub="Pending Payment"
          />

          <DashboardCard
            title="Attendance"
            value={`${attendance}%`}
            icon={<CheckCircleIcon className="h-6 text-green-600" />}
            bg="bg-green-100"
            check
          />
        </div>
        <ExtraOptions/>
      </div>
    </div>
  );
}
