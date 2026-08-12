import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import SettingsView from "../components/SettingsView";
import { getWeeklyActivity } from "../utils/activity";
import { fetchDashboard } from "../api";

/* ---------------- Weekly Activity Bar Chart ---------------- */
function ActivityChart() {
  const activity = getWeeklyActivity();
  const max = Math.max(...activity.map((a) => a.count), 1);

  return (
    <div className="h-56 rounded-xl border border-border bg-bg flex items-end gap-3 p-4">
      {activity.map((a, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
          <div
            className="w-full rounded-md bg-accent/80 transition-all"
            style={{ height: `${(a.count / max) * 100}%`, minHeight: "4px" }}
            title={`${a.count} reviews`}
          />
          <span className="text-xs text-muted">{a.day}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Language Donut Chart ---------------- */
function LanguageChart({ reviews }) {
  const data = useMemo(() => {
    const counts = {};
    reviews.forEach((r) => {
      const lang = (r.language || "unknown").toLowerCase();
      counts[lang] = (counts[lang] || 0) + 1;
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count, pct: (count / total) * 100 }))
      .sort((a, b) => b.count - a.count);
  }, [reviews]);

  const colors = ["#58a6ff", "#3fb950", "#f778ba", "#d29922", "#a371f7", "#f85149", "#79c0ff", "#56d364"];

  if (!data.length) {
    return (
      <div className="h-56 flex items-center justify-center text-sm text-muted">
        No language data yet
      </div>
    );
  }

  const radius = 70;
  const strokeWidth = 22;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex items-center gap-6">
      <div className="relative shrink-0">
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle
            cx="90" cy="90" r={radius}
            fill="none"
            stroke="#1f2937"
            strokeWidth={strokeWidth}
          />
          {data.map((d, i) => {
            const length = (d.pct / 100) * circumference;
            const seg = (
              <circle
                key={i}
                cx="90" cy="90" r={radius}
                fill="none"
                stroke={colors[i % colors.length]}
                strokeWidth={strokeWidth}
                strokeDasharray={`${length} ${circumference - length}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 90 90)"
                style={{ transition: "stroke-dasharray 0.5s ease" }}
              />
            );
            offset += length;
            return seg;
          })}
        </svg>
      </div>

      <div className="flex-1 space-y-2 min-w-0">
        {data.slice(0, 6).map((d, i) => (
          <div key={d.name} className="flex items-center gap-2 text-sm">
            <span
              className="w-3 h-3 rounded-sm shrink-0"
              style={{ background: colors[i % colors.length] }}
            />
            <span className="capitalize text-text truncate flex-1">{d.name}</span>
            <span className="text-muted text-xs shrink-0">{d.pct.toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Main Dashboard ---------------- */
function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    stats: { total_reviews: 0, open_issues: 0, security_alerts: 0, avg_score: 0 },
    repositories: [],
    recent_reviews: [],
  });

  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      const userId = localStorage.getItem("codepulse_user_id");
      if (!userId) {
        navigate("/login");
        return;
      }

      try {
        const result = await fetchDashboard(userId);
        if (result.success) {
          setData({
            stats: result.stats,
            repositories: result.repositories || [],
            recent_reviews: result.recent_reviews || [],
          });
        }
      } catch (err) {
        console.error("Failed to load dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

  return (
    <div className="h-screen bg-bg text-text flex flex-col relative overflow-hidden">
      <div
        className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full pointer-events-none glow-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(88,166,255,0.12) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none glow-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(88,166,255,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <Topbar
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div className="flex flex-1 overflow-hidden">
          <Sidebar
            isOpen={sidebarOpen}
            activeView={activeView}
            setActiveView={setActiveView}
          />

          <main className="flex-1 overflow-y-auto p-6 fade-in" key={activeView}>
            {activeView === "dashboard" && (
              <>
                <div className="mb-8">
                  <h2 className="text-3xl font-semibold">Dashboard</h2>
                  <p className="text-muted mt-2">
                    {loading ? "Loading your data..." : "Monitor code quality and AI review output."}
                  </p>
                </div>

                {/* Only Avg Score card */}
                <section className="grid grid-cols-1 md:grid-cols-2 mb-8">
                  <StatCard title="Avg Score" value={`${data.stats.avg_score}/10`} sub="Overall rating" />
                </section>

                {/* Language Breakdown + Quick Actions */}
                <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
                  <div className="xl:col-span-2 bg-panel border border-border rounded-2xl p-5 shadow-soft">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-lg font-medium">🌐 Language Breakdown</h3>
                      <span className="text-xs text-muted">By reviewed files</span>
                    </div>
                    <LanguageChart reviews={data.recent_reviews} />
                  </div>

                  <div className="bg-panel border border-border rounded-2xl p-5 shadow-soft">
                    <h3 className="text-lg font-medium mb-5">Quick Actions</h3>
                    <div className="space-y-3">
                      <button
                        onClick={() => navigate("/workspace")}
                        className="w-full bg-accent text-black font-medium py-3 rounded-xl hover:opacity-90 transition"
                      >
                        Open Workspace
                      </button>
                      <button
                        onClick={() => setActiveView("reviews")}
                        className="w-full border border-border py-3 rounded-xl text-text hover:bg-bg transition"
                      >
                        View Reviews
                      </button>
                      <button
                        onClick={() => setActiveView("analytics")}
                        className="w-full border border-border py-3 rounded-xl text-text hover:bg-bg transition"
                      >
                        View Analytics
                      </button>
                    </div>
                  </div>
                </section>

                {/* Weekly Activity */}
                <section className="bg-panel border border-border rounded-2xl p-5 shadow-soft">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-lg font-medium">📊 Weekly Activity</h3>
                    <span className="text-xs text-muted">Real usage tracked locally</span>
                  </div>
                  <ActivityChart />
                </section>
              </>
            )}

            {activeView === "reviews" && (
              <div>
                <h2 className="text-3xl font-semibold mb-6">Reviews</h2>
                <div className="space-y-4">
                  {data.recent_reviews.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between border border-border rounded-xl p-5 bg-panel card-hover"
                    >
                      <div>
                        <p className="font-medium">{item.file_name}</p>
                        <p className="text-sm text-muted mt-1">{item.summary || "Review completed"}</p>
                      </div>
                      <span className="text-sm text-accent font-medium">
                        {item.score}/10
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === "analytics" && (
              <div className="space-y-6">
                <h2 className="text-3xl font-semibold">Analytics</h2>
                <div className="bg-panel border border-border rounded-2xl p-6">
                  <h3 className="text-lg font-medium mb-5">🌐 Language Breakdown</h3>
                  <LanguageChart reviews={data.recent_reviews} />
                </div>
                <div className="bg-panel border border-border rounded-2xl p-6">
                  <h3 className="text-lg font-medium mb-5">📊 Weekly Activity</h3>
                  <ActivityChart />
                </div>
              </div>
            )}

            {activeView === "settings" && <SettingsView />}
          </main>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;