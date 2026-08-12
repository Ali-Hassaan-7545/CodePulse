function Sidebar({ isOpen, activeView, setActiveView }) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "reviews", label: "Reviews" },
    { id: "analytics", label: "Analytics" },
    { id: "settings", label: "Settings" },
  ];

  if (!isOpen) return null;

  return (
    <aside className="w-60 bg-panel border-r border-border p-4 shrink-0">
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition ${
              activeView === item.id
                ? "bg-bg text-text border border-border"
                : "text-muted hover:text-text hover:bg-bg/50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;