export default function StatusCard({
  title,
  value,
  sub,
  icon,
  bg,
  progress,
  check,
}) {
  return (
    <div className={`p-5 rounded-xl shadow bg-white`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>
         <p className="text-xl sm:text-2xl font-bold mt-1">
  {value}
</p>

        </div>
        <div
          className={`h-12 w-12 rounded-lg flex items-center justify-center ${bg}`}
        >
          {icon}
        </div>
      </div>

      {progress && (
        <div className="mt-4 h-2 bg-slate-200 rounded-full">
          <div
            className="h-2 bg-blue-500 rounded-full"
            style={{ width: progress }}
          />
        </div>
      )}

      {sub && (
        <p className="text-xs text-slate-400 mt-2">
          {sub}
        </p>
      )}

      {check && (
        <div className="mt-3 text-green-500 text-xl">
          ✓
        </div>
      )}
    </div>
  );
}
