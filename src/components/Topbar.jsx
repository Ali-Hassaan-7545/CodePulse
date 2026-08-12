function Topbar({ onToggleSidebar, searchQuery, setSearchQuery }) {
  return (
    <header className="h-16 border-b border-border bg-panel/90 backdrop-blur-md px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="text-sm text-muted hover:text-text transition"
        >
          ☰ Menu
        </button>

        <h1 className="text-xl font-semibold tracking-wide text-text">
          CodePulse
        </h1>
      </div>

      <div className="flex-1 max-w-xl mx-8">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search repositories..."
          className="w-full bg-bg border border-border rounded-xl px-4 py-2 text-sm text-text placeholder:text-muted outline-none focus:border-accent transition"
        />
      </div>

      <div className="text-sm text-muted">
        Welcome, Developer
      </div>
    </header>
  );
}

export default Topbar;