import { useState } from "react";

function ReviewPanel({ review, loading }) {
  const [activeTab, setActiveTab] = useState("bugs");

  if (loading) {
    return (
      <div className="h-full bg-panel border-l border-border flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto mb-3"></div>
          <p className="text-sm text-muted">Analyzing your code...</p>
        </div>
      </div>
    );
  }

  if (!review) {
    return (
      <div className="h-full bg-panel border-l border-border flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-sm text-muted mb-1">No review yet</p>
          <p className="text-xs text-muted">
            Click "Run AI Review" to analyze the selected file
          </p>
        </div>
      </div>
    );
  }

  const { score = 0, summary, bugs = [], security = [], suggestions = [] } = review;

  // Normalize score: if backend sends /100, convert to /10
  const displayScore = score > 10 ? (score / 10).toFixed(1) : Number(score).toFixed(1);

  const tabs = [
    { id: "bugs", label: "Bugs", count: bugs.length },
    { id: "security", label: "Security", count: security.length },
    { id: "suggestions", label: "Suggestions", count: suggestions.length },
  ];

  const getSeverityColor = (severity) => {
    const s = (severity || "").toLowerCase();
    if (s === "critical") return "bg-red-900/40 text-red-400 border-red-800/50";
    if (s === "high") return "bg-orange-900/40 text-orange-400 border-orange-800/50";
    if (s === "medium") return "bg-yellow-900/40 text-yellow-400 border-yellow-800/50";
    if (s === "low") return "bg-blue-900/40 text-blue-400 border-blue-800/50";
    return "bg-gray-800/40 text-gray-400 border-gray-700/50";
  };

  const getScoreColor = (s) => {
    if (s >= 8) return "text-green-400";
    if (s >= 6) return "text-yellow-400";
    return "text-red-400";
  };

  const activeItems =
    activeTab === "bugs" ? bugs : activeTab === "security" ? security : suggestions;

  return (
    <div className="h-full bg-panel border-l border-border flex flex-col min-h-0">
      <div className="p-4 border-b border-border shrink-0">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold">AI Review</h3>
          <div className={`text-2xl font-bold ${getScoreColor(displayScore)}`}>
            {displayScore}
            <span className="text-xs text-muted font-normal">/10</span>
          </div>
        </div>
        {summary && <p className="text-xs text-muted leading-relaxed">{summary}</p>}
      </div>

      <div className="flex border-b border-border shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm transition border-b-2 ${
              activeTab === tab.id
                ? "text-accent border-accent"
                : "text-muted border-transparent hover:text-text"
            }`}
          >
            <span>{tab.label}</span>
            <span className="text-xs bg-bg px-1.5 py-0.5 rounded-full">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 p-4 space-y-3">
        {activeItems.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center">
            <div>
              <p className="text-sm text-muted">
                No {activeTab} found. Great job!
              </p>
            </div>
          </div>
        ) : (
          activeItems.map((item, idx) => (
            <div
              key={idx}
              className="border border-border rounded-lg p-4 bg-bg/40 hover:border-accent/40 transition"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-sm font-semibold text-text flex-1">
                  {item.title || item.issue || `Issue ${idx + 1}`}
                </h4>
                {item.severity && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded border font-medium uppercase shrink-0 ${getSeverityColor(
                      item.severity
                    )}`}
                  >
                    {item.severity}
                  </span>
                )}
              </div>

              {item.line !== undefined && item.line !== null && (
                <p className="text-xs text-accent mb-2">Line: {item.line}</p>
              )}

              {item.description && (
                <p className="text-sm text-muted leading-relaxed whitespace-pre-wrap break-words">
                  {item.description}
                </p>
              )}

              {(item.fix || item.recommendation || item.suggestion) && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-green-400 font-semibold mb-1">
                    Recommendation
                  </p>
                  <p className="text-sm text-muted leading-relaxed whitespace-pre-wrap break-words">
                    {item.fix || item.recommendation || item.suggestion}
                  </p>
                </div>
              )}

              {item.code && (
                <pre className="mt-3 bg-bg border border-border rounded p-2 text-xs text-text overflow-x-auto">
                  <code>{item.code}</code>
                </pre>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ReviewPanel;