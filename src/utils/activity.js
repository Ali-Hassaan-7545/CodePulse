const KEY = "codepulse_activity";

// Get today's date as YYYY-MM-DD
function today() {
  return new Date().toISOString().split("T")[0];
}

// Track one activity (call when file is opened)
export function trackActivity() {
  const data = JSON.parse(localStorage.getItem(KEY) || "{}");
  const day = today();
  data[day] = (data[day] || 0) + 1;
  localStorage.setItem(KEY, JSON.stringify(data));
}

// Get last 7 days activity as array
export function getWeeklyActivity() {
  const data = JSON.parse(localStorage.getItem(KEY) || "{}");
  const result = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    result.push({
      day: d.toLocaleDateString("en", { weekday: "short" }),
      count: data[key] || 0,
    });
  }

  return result;
}