import { ChevronRight } from "lucide-react";

export default function ExtraOptions() {
  const items = [
    {
      title: "My Certificates",
      desc: "View & download certificates",
      icon: "📜",
      color: "text-indigo-600",
    },
    {
      title: "More Options",
      desc: "Explore additional features",
      icon: "🧩",
      color: "text-slate-600",
    },
    {
      title: "Process",
      desc: "Track ongoing progress",
      icon: "🧠",
      color: "text-purple-600",
    },
    {
      title: "Tasks",
      desc: "Pending & completed tasks",
      icon: "✅",
      color: "text-emerald-600",
    },
  ];

  return (
    /* OUTER CENTER WRAPPER */
    <div className="w-full flex justify-center px-3 mt-6">
      
      {/* WHITE CONTAINER */}
      <div
        className="
          w-[98%] 
          bg-white
          rounded-2xl
          shadow-lg
          p-5
        "
      >
        {/* GRID */}
        <div
          className="
            grid
            grid-cols-2        /* 📱 mobile: 2 + 2 */
            md:grid-cols-4     /* 💻 tablet & large: 1 row */
            gap-4
          "
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="
                rounded-xl
                p-4
                bg-gray-50
                flex items-center justify-between
                hover:bg-gray-100
                transition
                cursor-pointer
              "
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{item.icon}</div>

                <div>
                  <h3 className={`text-sm font-semibold ${item.color}`}>
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {item.desc}
                  </p>
                </div>
              </div>

              <ChevronRight size={18} className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
