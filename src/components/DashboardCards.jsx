export default function DashboardCard({ title, value, icon, bg, progress, sub, check }) {
  return (
    <div className={`min-w-[200px] p-4 rounded-lg shadow-md ${bg} flex flex-col items-start space-y-2`}>
      {icon && <div>{icon}</div>}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-xl font-bold">{value}</p>
      {progress && <p className="text-sm text-gray-500">Progress: {progress}</p>}
      {sub && <p className="text-sm text-gray-600">{sub}</p>}
      {check && <p className="text-green-600 font-semibold">✓ Completed</p>}
    </div>
  );
}
