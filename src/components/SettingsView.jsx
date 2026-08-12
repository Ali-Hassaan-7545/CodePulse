import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SettingsView() {
  const [username, setUsername] = useState(
    localStorage.getItem("codepulse_user") || "developer"
  );
  const [notifEmail, setNotifEmail] = useState(
    localStorage.getItem("notif_email") === "true"
  );
  const [notifPush, setNotifPush] = useState(
    localStorage.getItem("notif_push") === "true"
  );
  const [accent, setAccent] = useState(
    localStorage.getItem("accent_color") || "blue"
  );
  const [saved, setSaved] = useState(false);

  const navigate = useNavigate();

  const handleSave = () => {
    localStorage.setItem("codepulse_user", username);
    localStorage.setItem("notif_email", notifEmail);
    localStorage.setItem("notif_push", notifPush);
    localStorage.setItem("accent_color", accent);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClearActivity = () => {
    if (confirm("Clear all activity data?")) {
      localStorage.removeItem("codepulse_activity");
      alert("Activity data cleared.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("codepulse_user");
    navigate("/login");
  };

  const accentColors = [
    { key: "blue", hex: "#58a6ff" },
    { key: "green", hex: "#3fb950" },
    { key: "purple", hex: "#bc8cff" },
    { key: "orange", hex: "#f0883e" },
    { key: "pink", hex: "#f778ba" },
  ];

  return (
    <div className="max-w-3xl">
      <h2 className="text-3xl font-semibold mb-2">Settings</h2>
      <p className="text-muted mb-8">Manage your account and preferences.</p>

      {/* Profile */}
      <section className="bg-panel border border-border rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-medium mb-4">Profile</h3>

        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent flex items-center justify-center text-2xl font-semibold text-accent">
            {username.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium">{username}</p>
            <p className="text-xs text-muted">Developer Account</p>
          </div>
        </div>

        <label className="text-xs text-muted">Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mt-1 bg-bg border border-border rounded-lg px-3 py-2 text-text outline-none focus:border-accent transition"
        />
      </section>

      {/* Preferences */}
      <section className="bg-panel border border-border rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-medium mb-4">Preferences</h3>

        <label className="text-xs text-muted">Accent Color</label>
        <div className="flex gap-3 mt-3">
          {accentColors.map((c) => (
            <button
              key={c.key}
              onClick={() => setAccent(c.key)}
              className={`w-9 h-9 rounded-full transition ${
                accent === c.key ? "ring-2 ring-offset-2 ring-offset-panel ring-text" : ""
              }`}
              style={{ backgroundColor: c.hex }}
              title={c.key}
            />
          ))}
        </div>
        <p className="text-xs text-muted mt-3">
          Note: Full theme customization coming with backend.
        </p>
      </section>

      {/* Notifications */}
      <section className="bg-panel border border-border rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-medium mb-4">Notifications</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Email Notifications</p>
              <p className="text-xs text-muted">Get review results in your inbox.</p>
            </div>
            <button
              onClick={() => setNotifEmail(!notifEmail)}
              className={`w-11 h-6 rounded-full transition relative ${
                notifEmail ? "bg-accent" : "bg-border"
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${
                  notifEmail ? "left-5" : "left-0.5"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Push Notifications</p>
              <p className="text-xs text-muted">Browser alerts for critical issues.</p>
            </div>
            <button
              onClick={() => setNotifPush(!notifPush)}
              className={`w-11 h-6 rounded-full transition relative ${
                notifPush ? "bg-accent" : "bg-border"
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${
                  notifPush ? "left-5" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Danger zone */}
      <section className="bg-panel border border-danger/40 rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-medium mb-4 text-danger">Danger Zone</h3>

        <div className="space-y-3">
          <button
            onClick={handleClearActivity}
            className="w-full text-left border border-border rounded-lg p-3 hover:border-danger hover:bg-danger/10 transition"
          >
            <p className="text-sm font-medium">Clear Activity Data</p>
            <p className="text-xs text-muted mt-1">
              Removes all locally tracked review activity.
            </p>
          </button>

          <button
            onClick={handleLogout}
            className="w-full text-left border border-border rounded-lg p-3 hover:border-danger hover:bg-danger/10 transition"
          >
            <p className="text-sm font-medium">Log Out</p>
            <p className="text-xs text-muted mt-1">
              Sign out of your CodePulse account.
            </p>
          </button>
        </div>
      </section>

      {/* Save button */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          className="bg-accent text-black font-medium px-6 py-2.5 rounded-lg hover:opacity-90 transition"
        >
          Save Changes
        </button>
        {saved && <span className="text-sm text-success">✓ Saved successfully</span>}
      </div>
    </div>
  );
}

export default SettingsView;