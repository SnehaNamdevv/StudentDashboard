export default function Help() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Help & Support</h1>

      <div className="grid gap-5 md:grid-cols-2">
        <HelpCard
          icon="🏠"
          title="Dashboard"
          text="View attendance, fees, performance overview."
        />
        <HelpCard
          icon="💬"
          title="Messages"
          text="Chat with institute or admin."
        />
        <HelpCard
          icon="🔔"
          title="Notifications"
          text="Latest alerts and updates."
        />
        <HelpCard
          icon="📅"
          title="Lecture Schedule"
          text="Daily and weekly class schedule."
        />
      </div>

      <button className="mt-8 px-5 py-2 bg-blue-600 text-white rounded-lg">
        Contact Support
      </button>
    </div>
  );
}

function HelpCard({ icon, title, text }) {
  return (
    <div className="p-5 bg-white rounded-xl shadow">
      <div className="text-xl mb-2">{icon} <b>{title}</b></div>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  );
}
